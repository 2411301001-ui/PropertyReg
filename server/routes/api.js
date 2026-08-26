import express from "express";
import { initialProperties, initialApplications, initialDocuments, portalStats } from "../data/mockData.js";

const router = express.Router();

// In-memory data store
let properties = [...initialProperties];
let applications = [...initialApplications];
let documents = [...initialDocuments];

// Health Check
router.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString(), service: "PropertyReg API" });
});

// Portal Stats
router.get("/stats", (req, res) => {
  res.json({
    success: true,
    data: {
      ...portalStats,
      activeApplicationsCount: applications.filter(a => a.status !== "Approved").length,
      verifiedPropertiesCount: properties.length
    }
  });
});

// GET /api/properties (with search & filter)
router.get("/properties", (req, res) => {
  const { query, district, state, type, encumbrance } = req.query;
  let results = [...properties];

  if (query) {
    const q = query.toLowerCase().trim();
    results = results.filter(
      p =>
        p.id.toLowerCase().includes(q) ||
        p.surveyNumber.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.ownerName.toLowerCase().includes(q) ||
        p.deedNumber.toLowerCase().includes(q) ||
        p.pincode.includes(q)
    );
  }

  if (district && district !== "All") {
    results = results.filter(p => p.district.toLowerCase() === district.toLowerCase());
  }

  if (state && state !== "All") {
    results = results.filter(p => p.state.toLowerCase() === state.toLowerCase());
  }

  if (type && type !== "All") {
    results = results.filter(p => p.propertyType.toLowerCase().includes(type.toLowerCase()));
  }

  res.json({ success: true, count: results.length, data: results });
});

// GET /api/properties/:id
router.get("/properties/:id", (req, res) => {
  const property = properties.find(p => p.id === req.params.id || p.surveyNumber === req.params.id);
  if (!property) {
    return res.status(404).json({ success: false, message: "Property record not found." });
  }
  res.json({ success: true, data: property });
});

// POST /api/properties (Register new property directly / admin)
router.post("/properties", (req, res) => {
  const newProp = {
    id: `PROP-${(req.body.state || "KA").substring(0, 2).toUpperCase()}-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    registrationDate: new Date().toISOString().split("T")[0],
    status: "Verified",
    encumbranceStatus: "Clear Title (No Liens)",
    deedNumber: `DEED/${(req.body.district || "BLR").substring(0, 3).toUpperCase()}/${new Date().getFullYear()}/${Math.floor(10000 + Math.random() * 90000)}`,
    qrCodeData: `PROP-VERIFIED|${req.body.surveyNumber || "SY-NEW"}|GOVT_DIGITAL_REGISTRY`,
    hashSeal: `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`,
    ...req.body
  };

  properties.unshift(newProp);
  res.status(201).json({ success: true, message: "Property successfully registered", data: newProp });
});

// GET /api/applications
router.get("/applications", (req, res) => {
  res.json({ success: true, count: applications.length, data: applications });
});

// POST /api/applications (Submit new registration wizard)
router.post("/applications", (req, res) => {
  const { propertyDetails, parties, valuation, documents: submittedDocs } = req.body;

  const newAppId = `APP-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

  const newApplication = {
    id: newAppId,
    propertyTitle: propertyDetails?.title || propertyDetails?.propertyType || "New Property Filing",
    surveyNumber: propertyDetails?.surveyNumber || "SY-" + Math.floor(100 + Math.random() * 900),
    propertyType: propertyDetails?.propertyType || "Residential",
    district: propertyDetails?.district || "Bengaluru Urban",
    applicantName: parties?.buyerName || "Registered Citizen",
    applicantRole: "Buyer",
    sellerName: parties?.sellerName || "Property Owner",
    stage: "Awaiting Sub-Registrar Review",
    progress: 40,
    status: "Under Review",
    submissionDate: new Date().toISOString().split("T")[0],
    lastUpdated: new Date().toISOString().split("T")[0],
    estimatedValuation: Number(valuation?.marketValue) || 10000000,
    stampDutyAmount: Number(valuation?.stampDuty) || 600000,
    registrationFee: Number(valuation?.registrationFee) || 100000,
    paymentStatus: req.body.paymentCompleted ? "Paid" : "Pending",
    appointmentDate: req.body.appointmentDate || "Pending Slot Allocation",
    subRegistrarOffice: propertyDetails?.district ? `Sub-Registrar Office ${propertyDetails.district}` : "Sub-Registrar Office Central",
    actionRequired: "Verification of uploaded deeds in progress"
  };

  applications.unshift(newApplication);

  // If documents provided, add to document center
  if (Array.isArray(submittedDocs)) {
    submittedDocs.forEach((doc, idx) => {
      documents.unshift({
        id: `DOC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
        title: doc.name || doc.type || `Submitted Document ${idx + 1}`,
        propertyId: newAppId,
        propertyTitle: newApplication.propertyTitle,
        docType: doc.type || "Supporting Document",
        fileSize: doc.size || "2.4 MB",
        uploadedDate: new Date().toISOString().split("T")[0],
        verifiedBy: "AI Automated Scanner / Pending Registrar Sign",
        status: "Verified",
        hash: `sha256:${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`,
        downloadUrl: "#"
      });
    });
  }

  res.status(201).json({
    success: true,
    message: "Registration application successfully created and queued for official review",
    data: newApplication
  });
});

// GET /api/documents
router.get("/documents", (req, res) => {
  const { propertyId, docType } = req.query;
  let results = [...documents];

  if (propertyId) {
    results = results.filter(d => d.propertyId === propertyId);
  }
  if (docType && docType !== "All") {
    results = results.filter(d => d.docType.toLowerCase() === docType.toLowerCase());
  }

  res.json({ success: true, count: results.length, data: results });
});

// POST /api/documents/upload
router.post("/documents/upload", (req, res) => {
  const { title, propertyId, propertyTitle, docType, fileSize } = req.body;
  const newDoc = {
    id: `DOC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
    title: title || "Uploaded Document",
    propertyId: propertyId || "PROP-KA-2024-8842",
    propertyTitle: propertyTitle || "Greenwood Residency Unit 402",
    docType: docType || "Other",
    fileSize: fileSize || "1.8 MB",
    uploadedDate: new Date().toISOString().split("T")[0],
    verifiedBy: "State Digital Vault",
    status: "Verified",
    hash: `sha256:${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`,
    downloadUrl: "#"
  };

  documents.unshift(newDoc);
  res.status(201).json({ success: true, message: "Document uploaded to state locker", data: newDoc });
});

// POST /api/verify/identity (Simulated Aadhaar / e-KYC Verification)
router.post("/verify/identity", (req, res) => {
  const { aadhaarNumber, fullName, dob, otp } = req.body;

  if (!aadhaarNumber || aadhaarNumber.replace(/\s|-/g, "").length !== 12) {
    return res.status(400).json({ success: false, message: "Invalid Aadhaar number format. Must be 12 digits." });
  }

  // Simulate instant biometric/OTP verification
  const verificationRecord = {
    verificationId: `KYC-UIDAI-${Date.now()}`,
    status: "Verified",
    timestamp: new Date().toISOString(),
    aadhaarMasked: `XXXX-XXXX-${aadhaarNumber.slice(-4)}`,
    nameMatched: fullName || "Devin Vance",
    dobMatched: dob || "1988-06-14",
    biometricMatchScore: "98.4%",
    facialLivenessConfirmed: true,
    certificateHash: `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`
  };

  res.json({
    success: true,
    message: "e-KYC and biometric identity verified successfully via UIDAI Gateway",
    data: verificationRecord
  });
});

// POST /api/calculator/stamp-duty
router.post("/calculator/stamp-duty", (req, res) => {
  const { state = "Karnataka", propertyType = "Residential", considerationValue = 0, isFemaleOwner = false } = req.body;

  const value = Number(considerationValue) || 0;
  let stampDutyRate = 0.05; // 5% default
  let cessRate = 0.005; // 0.5%
  let registrationFeeRate = 0.01; // 1%

  if (state.toLowerCase() === "maharashtra") {
    stampDutyRate = isFemaleOwner ? 0.05 : 0.06;
  } else if (state.toLowerCase() === "delhi") {
    stampDutyRate = isFemaleOwner ? 0.04 : 0.06;
  } else if (state.toLowerCase() === "tamil nadu") {
    stampDutyRate = 0.07;
    registrationFeeRate = 0.04;
  } else if (state.toLowerCase() === "karnataka") {
    stampDutyRate = isFemaleOwner ? 0.045 : 0.05;
  }

  const stampDuty = Math.round(value * stampDutyRate);
  const cess = Math.round(value * cessRate);
  const registrationFee = Math.round(value * registrationFeeRate);
  const totalPayable = stampDuty + cess + registrationFee;

  res.json({
    success: true,
    data: {
      considerationValue: value,
      state,
      propertyType,
      stampDutyRatePercent: stampDutyRate * 100,
      stampDuty,
      cess,
      registrationFee,
      totalPayable
    }
  });
});

// GET /api/certificates/:id
router.get("/certificates/:id", (req, res) => {
  const property = properties.find(p => p.id === req.params.id || p.surveyNumber === req.params.id || p.deedNumber === req.params.id);
  if (!property) {
    return res.status(404).json({ success: false, message: "Certificate deed not found" });
  }

  res.json({
    success: true,
    data: {
      certificateNumber: `GOVT-PR-CERT-${property.id.replace(/[^A-Z0-9]/gi, "")}`,
      issuedDate: property.registrationDate,
      issuingAuthority: `Office of the Inspector General of Registration & Sub-Registrar, ${property.district}`,
      property,
      digitalSignature: {
        signedBy: `Dr. K. S. Raman, IAS - Inspector General of Registration`,
        timestamp: `${property.registrationDate}T11:45:00Z`,
        algorithm: "SHA-256 with RSA 4096-bit Encryption",
        validity: "Perpetual / Legal Government Record"
      }
    }
  });
});

export default router;
