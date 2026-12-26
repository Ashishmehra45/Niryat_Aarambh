import React, { useState, useMemo } from "react";
import {
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  FileText,
  Briefcase,
  UploadCloud,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  Lock,
  Loader2,
  ClipboardCheck,
  Award,
  Eye,
  EyeOff,
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api from "../utils/axiosConfig";

// ==========================================
// 📋 CHECKLIST DATA (AUSTRALIA, USA, EUROPE & ASIA)
// ==========================================
const EXPORT_CHECKLISTS = {
  australia: {
    label: "India to Australia",
    shortLabel: "Australia",
    sections: [
      {
        title: "1. Export documents",
        items: [
          "Import Export Code (IEC)",
          "GST registration and LUT, if applicable",
          "Commercial invoice",
          "Packing list",
          "Shipping bill",
          "Bill of Lading / Airway Bill",
          "Certificate of Origin, if required",
          "Insurance certificate, if required",
          "Purchase order",
        ],
      },
      {
        title: "2. Wood quality verification",
        items: [
          "Wood species declaration",
          "Timber origin certificate or evidence",
          "Legal timber purchase invoices",
          "Moisture content test report",
          "Kiln-drying certificate, if applicable",
          "Wood quality and grade inspection report",
          "Pest-free inspection report",
          "Phytosanitary certificate, if required",
          "Fumigation or treatment certificate, if required",
          "CITES permit, if applicable",
        ],
      },
      {
        title: "3. Chemical verification",
        items: [
          "MSDS / SDS for paints, polish and adhesives",
          "Formaldehyde emission test for engineered wood",
          "Heavy metal test for paint and polish",
          "Chemical composition declaration",
          "Restricted substance test, if applicable",
          "Laboratory test report",
          "Certificate of Analysis (COA), if required",
        ],
      },
      {
        title: "4. Packaging and safety",
        items: [
          "ISPM 15 compliance for regulated wooden packaging",
          "Container cleanliness declaration",
          "Packing declaration",
          "Furniture safety inspection",
          "Product warning labels, where required",
        ],
      },
      {
        title: "5. Australian compliance",
        items: [
          "BICON import requirements verification",
          "Manufacturer’s declaration, if required",
          "Timber legality verification",
          "Australian customs import declaration",
          "Product-specific safety compliance",
        ],
      },
    ],
  },
  usa: {
    label: "India to USA",
    shortLabel: "USA",
    sections: [
      {
        title: "1. Export documents",
        items: [
          "Import Export Code (IEC)",
          "Commercial invoice",
          "Packing list",
          "Shipping bill",
          "Bill of Lading / Airway Bill",
          "Certificate of Origin, if required",
          "GST invoice and e-way bill",
          "Insurance certificate, if applicable",
          "Purchase order",
        ],
      },
      {
        title: "2. Wood quality verification",
        items: [
          "Wood species declaration",
          "Country of harvest declaration",
          "Legal timber purchase invoices",
          "Moisture content test report",
          "Kiln-drying certificate, if applicable",
          "Wood quality inspection report",
          "Dimensional inspection report",
          "Structural strength test report",
          "Polish and finish inspection report",
          "Pre-shipment inspection report",
        ],
      },
      {
        title: "3. Chemical verification",
        items: [
          "Formaldehyde emission compliance",
          "TSCA Title VI compliance for regulated composite wood",
          "Lead testing in paint and polish, where applicable",
          "Heavy metal testing, if applicable",
          "MSDS / SDS for chemicals",
          "Technical Data Sheet (TDS)",
          "Restricted chemical test reports",
          "Adhesive and coating declarations",
        ],
      },
      {
        title: "4. Upholstered furniture compliance",
        items: [
          "TB 117-2013 component test reports",
          "Fabric flammability testing",
          "Foam flammability testing",
          "CPSC flammability compliance label",
        ],
      },
      {
        title: "5. US-specific compliance",
        items: [
          "Lacey Act declaration, if applicable",
          "CITES permit, if applicable",
          "ISPM 15 compliance for wooden packaging",
          "TSCA Title VI product label, where applicable",
          "Country of origin marking",
          "Phytosanitary certificate, if required",
          "US customs clearance documentation",
          "CPSC compliance for applicable products",
        ],
      },
      {
        title: "6. Before shipment",
        items: [
          "Confirm HS code",
          "Verify wood and chemical test reports",
          "Check product labels",
          "Verify wooden packaging",
          "Complete final quality inspection",
          "Obtain importer and customs broker approval",
        ],
      },
    ],
  },
  europe: {
    label: "India to Europe (EU)",
    shortLabel: "Europe (EU)",
    sections: [
      {
        title: "1. Export Documents",
        items: [
          "Import Export Code (IEC)",
          "GST registration and LUT, if applicable",
          "Commercial invoice",
          "Packing list",
          "Shipping bill",
          "Bill of Lading / Airway Bill",
          "Certificate of Origin, if required",
          "Insurance certificate, if applicable",
        ],
      },
      {
        title: "2. Wood Quality Verification",
        items: [
          "Wood species declaration",
          "Country of timber harvest",
          "Legal timber purchase invoices",
          "Moisture content test report",
          "Kiln-drying certificate, if applicable",
          "Wood quality inspection report",
          "Structural strength test report",
          "FSC / PEFC certification, if required",
          "CITES permit, if applicable",
        ],
      },
      {
        title: "3. Chemical Verification",
        items: [
          "Formaldehyde emission test",
          "Heavy metal testing",
          "REACH chemical compliance",
          "VOC emission test, if required",
          "Paint and polish safety report",
          "MSDS / SDS for chemicals",
          "Adhesive and coating declarations",
          "Fabric and foam safety testing, if applicable",
          "Laboratory test reports",
        ],
      },
      {
        title: "4. European Compliance",
        items: [
          "EUDR timber traceability and due diligence",
          "GPSR product safety documentation",
          "REACH compliance documentation",
          "ISPM 15 compliance for wooden packaging",
          "Product identification and safety labels",
          "EU-based responsible economic operator",
          "CE marking only if specific legislation requires it",
        ],
      },
      {
        title: "5. Before Shipment",
        items: [
          "Confirm HS code and import duties",
          "Verify all chemical test reports",
          "Complete quality inspection",
          "Verify packaging and labelling",
          "Obtain importer approval",
        ],
      },
    ],
  },
  asia: {
    label: "India to Asia",
    shortLabel: "Asia",
    sections: [
      {
        title: "1. Export Documents",
        items: [
          "Import Export Code (IEC)",
          "GST registration and LUT, if applicable",
          "Commercial invoice and packing list",
          "Shipping bill",
          "Bill of Lading / Air Waybill",
          "Certificate of Origin, if required",
        ],
      },
      {
        title: "2. Wood Quality Verification",
        items: [
          "Wood species and harvest-country declaration",
          "Legal timber purchase invoices",
          "Moisture content test report",
          "Kiln-drying certificate, if applicable",
          "Wood quality and strength inspection report",
          "Phytosanitary or treatment certificate, if required",
          "CITES permit for controlled species, if applicable",
        ],
      },
      {
        title: "3. Chemical Verification",
        items: [
          "Safety Data Sheets (SDS) for paint, polish and adhesives",
          "Formaldehyde emission report for engineered wood, if required",
          "Heavy metal and restricted-substance test reports, if applicable",
          "Fabric and foam flammability reports, if required",
          "Supplier declarations for coatings and adhesives",
        ],
      },
      {
        title: "4. Country-Specific Compliance",
        items: [
          "Japan: Check plant quarantine and timber sourcing requirements.",
          "UAE: Confirm product conformity and labelling requirements.",
          "Saudi Arabia: Check SABER registration and conformity certification for the product.",
          "Singapore: Confirm customs, product safety and plant health requirements.",
        ],
      },
      {
        title: "5. Before Shipment",
        items: [
          "Confirm the destination HS code and import duties.",
          "Verify ISPM 15 marks on regulated wooden packaging.",
          "Match test reports to the furniture models and materials.",
          "Obtain written clearance from the importer or customs broker.",
        ],
      },
    ],
  },
};

const COUNTRY_KEYS = ["australia", "usa", "europe", "asia"];

const InputField = ({
  label,
  icon: Icon,
  type = "text",
  name,
  placeholder,
  required = false,
  disabled = false,
  value,
  onChange,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative flex items-center">
        <Icon className="absolute left-3 text-slate-400" size={18} />
        <input
          type={isPassword ? (showPassword ? "text" : "password") : type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`w-full pl-10 ${
            isPassword ? "pr-10" : "pr-4"
          } py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none transition-all ${
            disabled
              ? "opacity-60 cursor-not-allowed bg-slate-100"
              : "focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 text-slate-400 hover:text-slate-600 transition-colors"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
};

const SellerRegistration = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // EMAIL OTP STATES
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);

  // CHECKLIST STATES
  const [activeCountry, setActiveCountry] = useState("australia");
  const [checklistAnswers, setChecklistAnswers] = useState({
    australia: {},
    usa: {},
    europe: {},
    asia: {},
  });

  const [formData, setFormData] = useState({
    businessPhone: "",
    businessEmail: "",
    password: "",
    confirmPassword: "",
    businessName: "",
    ownerName: "",
    country: "",
    state: "",
    city: "",
    address: "",
    companyDescription: "",
    gstNumber: "",
    exportLicense: "",
    website: "",
    profileImage: null,
    coverImage: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files[0] }));
  };

  // ================= EMAIL OTP HANDLERS =================
  const handleSendEmailOtp = async () => {
    if (!formData.businessEmail || !formData.businessEmail.includes("@")) {
      return toast.error("Please enter a valid business email.");
    }
    setSendingOtp(true);
    try {
      const res = await api.post("/sellers/send-email-otp", {
        businessEmail: formData.businessEmail,
      });
      setOtpSent(true);
      toast.success(res.data.message || "OTP sent to your email!");
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to send OTP.");
    } finally {
      setSendingOtp(false);
    }
  };

  const handleVerifyEmailOtp = async () => {
    if (!otp || otp.trim().length < 4) {
      return toast.error("Please enter the OTP sent to your email.");
    }
    setVerifyingOtp(true);
    try {
      const res = await api.post("/sellers/verify-email-otp", {
        businessEmail: formData.businessEmail,
        otp: otp.trim(),
      });
      setIsEmailVerified(true);
      toast.success(res.data.message || "Email verified successfully!");
    } catch (error) {
      toast.error(error.response?.data?.error || "Invalid or expired OTP.");
    } finally {
      setVerifyingOtp(false);
    }
  };

  // ================= CHECKLIST HANDLER & % CALCULATION =================
  const handleChecklistSelect = (countryKey, itemKey, value) => {
    setChecklistAnswers((prev) => ({
      ...prev,
      [countryKey]: {
        ...prev[countryKey],
        [itemKey]: prev[countryKey][itemKey] === value ? undefined : value,
      },
    }));
  };

  const compatibilityScores = useMemo(() => {
    const calcScore = (countryKey) => {
      const allItems = EXPORT_CHECKLISTS[countryKey].sections.flatMap(
        (s) => s.items
      );
      const totalItems = allItems.length;
      const answers = checklistAnswers[countryKey] || {};

      let yesCount = 0;
      let noCount = 0;
      let naCount = 0;

      allItems.forEach((item, idx) => {
        const key = `${countryKey}_${idx}`;
        const val = answers[key];
        if (val === "yes") yesCount++;
        else if (val === "no") noCount++;
        else if (val === "na") naCount++;
      });

      const applicableCount = totalItems - naCount;
      const percentage =
        applicableCount > 0 ? Math.round((yesCount / applicableCount) * 100) : 0;

      return {
        percentage,
        yesCount,
        noCount,
        naCount,
        applicableCount,
        totalItems,
      };
    };

    return {
      australia: calcScore("australia"),
      usa: calcScore("usa"),
      europe: calcScore("europe"),
      asia: calcScore("asia"),
    };
  }, [checklistAnswers]);

  const getScoreColor = (pct) => {
    if (pct >= 75) return "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (pct >= 40) return "text-amber-600 bg-amber-50 border-amber-200";
    return "text-slate-600 bg-slate-100 border-slate-200";
  };

  const getProgressBarColor = (pct) => {
    if (pct >= 75) return "bg-emerald-500";
    if (pct >= 40) return "bg-amber-500";
    return "bg-blue-600";
  };

  // ================= STEP VALIDATION =================
  const handleNextStep = () => {
    if (step === 1) {
      if (!isEmailVerified) {
        return toast.error("Please verify your email with OTP before continuing.");
      }
      if (
        !formData.businessPhone ||
        !formData.businessEmail ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        return toast.error("Please fill all required account details.");
      }
      if (formData.password.length < 6) {
        return toast.error("Password must be at least 6 characters.");
      }
      if (formData.password !== formData.confirmPassword) {
        return toast.error("Passwords do not match.");
      }
    } else if (step === 2) {
      if (
        !formData.businessName ||
        !formData.ownerName ||
        !formData.country ||
        !formData.state ||
        !formData.city ||
        !formData.address
      ) {
        return toast.error("Please fill all required business details.");
      }
    } else if (step === 3) {
      if (!formData.gstNumber) {
        return toast.error("Please enter your GST Number.");
      }
    }
    setStep(step + 1);
  };

  // ================= API CALL (FINAL SUBMIT) =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();

      Object.keys(formData).forEach((key) => {
        if (
          key !== "profileImage" &&
          key !== "coverImage" &&
          key !== "confirmPassword"
        ) {
          formDataToSend.append(key, formData[key]);
        }
      });

      if (formData.profileImage) {
        formDataToSend.append("profileImage", formData.profileImage);
      }
      if (formData.coverImage) {
        formDataToSend.append("coverImage", formData.coverImage);
      }

      formDataToSend.append("exportChecklists", JSON.stringify(checklistAnswers));
      formDataToSend.append(
        "compatibilityScores",
        JSON.stringify({
          australia: compatibilityScores.australia.percentage,
          usa: compatibilityScores.usa.percentage,
          europe: compatibilityScores.europe.percentage,
          asia: compatibilityScores.asia.percentage,
        })
      );

      const response = await api.post("/sellers/register", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      localStorage.setItem("sellerToken", response.data.token);
      localStorage.setItem("sellerId", response.data.seller._id);
      localStorage.setItem("userName", response.data.seller.businessName);

      toast.success("Registration Successful!");

      setTimeout(() => {
        navigate("/seller/choose-plan", {
          state: { sellerId: response.data.seller?._id },
        });
      }, 1000);
    } catch (error) {
      toast.error(error.response?.data?.error || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  let runningIndex = 0;

  const passwordsMatch =
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword;
  const passwordsMismatch =
    formData.confirmPassword.length > 0 &&
    formData.password !== formData.confirmPassword;

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6">
      <Toaster position="top-right" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-slate-800 mb-2">
            Become a Verified Exporter
          </h1>
          <p className="text-slate-500">
            Register your business, verify your email, and check your export readiness.
          </p>
        </div>

        {/* Progress Bar (4 Steps) */}
        <div className="flex items-center justify-center mb-8 max-w-3xl mx-auto">
          {[
            { num: 1, label: "Account" },
            { num: 2, label: "Business" },
            { num: 3, label: "Documents" },
            { num: 4, label: "Checklist" },
          ].map((item, idx) => (
            <React.Fragment key={item.num}>
              <div
                className={`flex flex-col items-center ${
                  step >= item.num ? "text-blue-600" : "text-slate-400"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mb-1.5 text-sm ${
                    step >= item.num ? "bg-blue-600 text-white" : "bg-slate-200"
                  }`}
                >
                  {step > item.num ? <CheckCircle2 size={16} /> : item.num}
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  {item.label}
                </span>
              </div>
              {idx < 3 && (
                <div
                  className={`flex-1 h-1 mx-2 sm:mx-4 rounded-full ${
                    step > item.num ? "bg-blue-600" : "bg-slate-200"
                  }`}
                ></div>
              )}
            </React.Fragment>
          ))}
        </div>

        <form
          onSubmit={step === 4 ? handleSubmit : (e) => e.preventDefault()}
          className="bg-white rounded-2xl shadow-xl overflow-hidden min-h-[420px]"
        >
          {/* ================= STEP 1: ACCOUNT SETUP & EMAIL OTP ================= */}
          {step === 1 && (
            <div className="p-8 md:p-12 max-w-xl mx-auto flex flex-col justify-center h-full animate-in fade-in zoom-in-95 duration-300">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User size={32} />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">Account Setup</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Verify your business email to unlock registration.
                </p>
              </div>

              <div className="space-y-5">
                {/* Email + Send OTP */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-slate-700">
                      Business Email <span className="text-red-500">*</span>
                    </label>
                    {isEmailVerified && (
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 size={14} /> Verified
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <div className="relative flex-1 flex items-center">
                      <Mail className="absolute left-3 text-slate-400" size={18} />
                      <input
                        type="email"
                        name="businessEmail"
                        value={formData.businessEmail}
                        onChange={handleChange}
                        disabled={isEmailVerified}
                        placeholder="contact@company.com"
                        required
                        className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none transition-all ${
                          isEmailVerified
                            ? "opacity-70 cursor-not-allowed bg-emerald-50/50 border-emerald-200"
                            : "focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        }`}
                      />
                    </div>
                    {!isEmailVerified && (
                      <button
                        type="button"
                        onClick={handleSendEmailOtp}
                        disabled={sendingOtp}
                        className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg whitespace-nowrap transition-all disabled:opacity-60 flex items-center gap-1.5"
                      >
                        {sendingOtp ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : null}
                        {otpSent ? "Resend OTP" : "Send OTP"}
                      </button>
                    )}
                  </div>
                </div>

                {/* OTP Verification Input */}
                {otpSent && !isEmailVerified && (
                  <div className="p-4 bg-blue-50/60 border border-blue-100 rounded-xl space-y-2.5 animate-in fade-in">
                    <label className="text-xs font-bold text-blue-800 uppercase tracking-wider">
                      Enter 6-Digit Email OTP
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="Enter OTP"
                        className="flex-1 px-4 py-2.5 bg-white border border-blue-200 rounded-lg text-sm font-bold tracking-widest outline-none focus:border-blue-500"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyEmailOtp}
                        disabled={verifyingOtp}
                        className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-all disabled:opacity-60 flex items-center gap-1.5"
                      >
                        {verifyingOtp ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : null}
                        Verify OTP
                      </button>
                    </div>
                  </div>
                )}

                <InputField
                  label="Business Phone Number"
                  icon={Phone}
                  type="tel"
                  name="businessPhone"
                  placeholder="Enter without +91 (e.g. 9876543210)"
                  value={formData.businessPhone}
                  onChange={handleChange}
                  required
                />

                <InputField
                  label="Password"
                  icon={Lock}
                  type="password"
                  name="password"
                  placeholder="Create a strong password (min 6 chars)"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <div>
                  <InputField
                    label="Confirm Password"
                    icon={Lock}
                    type="password"
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  {passwordsMismatch && (
                    <p className="text-xs font-semibold text-red-500 mt-1.5">
                      Passwords do not match.
                    </p>
                  )}
                  {passwordsMatch && (
                    <p className="text-xs font-semibold text-emerald-600 mt-1.5 flex items-center gap-1">
                      <CheckCircle2 size={13} /> Passwords match
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextStep}
                disabled={!isEmailVerified}
                className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold transition-all shadow-md shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isEmailVerified
                  ? "Save & Continue"
                  : "Verify Email to Continue"}
              </button>

              <p className="text-center text-sm font-medium text-slate-500 mt-6">
                Already have an account?{" "}
                <a href="/seller/login" className="text-blue-600 hover:underline">
                  Login here
                </a>
              </p>
            </div>
          )}

          {/* ================= STEP 2: BUSINESS DETAILS ================= */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="p-8 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                  <Briefcase className="text-blue-600" size={20} /> Business Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputField
                    label="Business Name"
                    icon={Building2}
                    name="businessName"
                    placeholder="Enter registered company name"
                    value={formData.businessName}
                    onChange={handleChange}
                    required
                  />
                  <InputField
                    label="Owner/Contact Name"
                    icon={User}
                    name="ownerName"
                    placeholder="Enter your full name"
                    value={formData.ownerName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                  <MapPin className="text-blue-600" size={20} /> Location Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <InputField
                    label="Country"
                    icon={Globe}
                    name="country"
                    placeholder="e.g. India"
                    value={formData.country}
                    onChange={handleChange}
                    required
                  />
                  <InputField
                    label="State"
                    icon={MapPin}
                    name="state"
                    placeholder="e.g. Madhya Pradesh"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                  <InputField
                    label="City"
                    icon={MapPin}
                    name="city"
                    placeholder="e.g. Bhopal"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                  <div className="md:col-span-2 lg:col-span-3">
                    <InputField
                      label="Full Address"
                      icon={MapPin}
                      name="address"
                      placeholder="Enter complete office/factory address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= STEP 3: LEGAL & DOCUMENTS ================= */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="p-8 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                  <ShieldCheck className="text-blue-600" size={20} /> Legal & Identity
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <InputField
                    label="GST Number"
                    icon={FileText}
                    name="gstNumber"
                    placeholder="Enter GSTIN"
                    value={formData.gstNumber}
                    onChange={handleChange}
                    required
                  />
                  <InputField
                    label="Export License (IEC)"
                    icon={FileText}
                    name="exportLicense"
                    placeholder="Import Export Code"
                    value={formData.exportLicense}
                    onChange={handleChange}
                  />
                  <InputField
                    label="Website (Optional)"
                    icon={Globe}
                    name="website"
                    placeholder="https://www.yourcompany.com"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">
                    Company Description
                  </label>
                  <textarea
                    name="companyDescription"
                    value={formData.companyDescription}
                    onChange={handleChange}
                    placeholder="Tell buyers about your manufacturing capacity..."
                    rows="4"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                  ></textarea>
                </div>
              </div>

              <div className="p-8 bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                  <UploadCloud className="text-blue-600" size={20} /> Brand Media
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-all rounded-xl p-6 text-center cursor-pointer relative">
                    <input
                      type="file"
                      name="profileImage"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept="image/*"
                    />
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <User size={24} />
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                      Upload Company Logo
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {formData.profileImage
                        ? formData.profileImage.name
                        : "PNG, JPG up to 2MB"}
                    </p>
                  </div>
                  <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-all rounded-xl p-6 text-center cursor-pointer relative">
                    <input
                      type="file"
                      name="coverImage"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept="image/*"
                    />
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <UploadCloud size={24} />
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                      Upload Cover Banner
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {formData.coverImage
                        ? formData.coverImage.name
                        : "High-res wide image"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= STEP 4: EXPORT READINESS CHECKLIST ================= */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              {/* Live Compatibility Score Header */}
              <div className="p-6 sm:p-8 bg-slate-900 text-white">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-black flex items-center gap-2">
                      <ClipboardCheck className="text-emerald-400" size={22} />
                      Furniture Export Readiness Checklist
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Optional self-assessment — mark items as Yes, No, or N/A to see your live market compatibility.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 w-max">
                    <Award size={15} className="text-amber-400" />
                    <span>N/A items don't reduce your score</span>
                  </div>
                </div>

                {/* Live Score Cards for Australia, USA, Europe (EU) & Asia */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {COUNTRY_KEYS.map((cKey) => {
                    const score = compatibilityScores[cKey];
                    const isSelected = activeCountry === cKey;
                    return (
                      <div
                        key={cKey}
                        onClick={() => setActiveCountry(cKey)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? "bg-slate-800 border-blue-500 ring-2 ring-blue-500/30"
                            : "bg-slate-800/50 border-slate-700 hover:border-slate-500"
                        }`}
                      >
                        <div className="flex justify-between items-center mb-2 gap-2">
                          <span className="text-sm font-bold text-white">
                            {EXPORT_CHECKLISTS[cKey].label}
                          </span>
                          <span
                            className={`text-xs font-black px-2.5 py-0.5 rounded-full border whitespace-nowrap ${getScoreColor(
                              score.percentage
                            )}`}
                          >
                            {score.percentage}% Compatible
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden mb-2">
                          <div
                            className={`h-full transition-all duration-300 ${getProgressBarColor(
                              score.percentage
                            )}`}
                            style={{ width: `${score.percentage}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                          <span>Yes: {score.yesCount}</span>
                          <span>No: {score.noCount}</span>
                          <span>N/A: {score.naCount}</span>
                          <span>
                            Applicable: {score.applicableCount}/{score.totalItems}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Checklist Sections */}
              <div className="p-6 sm:p-8 space-y-6 bg-slate-50/50 max-h-[550px] overflow-y-auto">
                {(() => {
                  runningIndex = 0;
                  return EXPORT_CHECKLISTS[activeCountry].sections.map(
                    (section, sIdx) => (
                      <div
                        key={sIdx}
                        className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm"
                      >
                        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
                          <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wide">
                            {section.title}
                          </h3>
                        </div>

                        <div className="divide-y divide-slate-100">
                          {section.items.map((itemText) => {
                            const itemKey = `${activeCountry}_${runningIndex}`;
                            runningIndex++;
                            const selectedVal =
                              checklistAnswers[activeCountry]?.[itemKey];

                            return (
                              <div
                                key={itemKey}
                                className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                              >
                                <span className="text-sm text-slate-700 font-medium">
                                  {itemText}
                                </span>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  {[
                                    {
                                      val: "yes",
                                      label: "Yes",
                                      activeCls:
                                        "bg-emerald-600 text-white border-emerald-600",
                                    },
                                    {
                                      val: "no",
                                      label: "No",
                                      activeCls:
                                        "bg-red-500 text-white border-red-500",
                                    },
                                    {
                                      val: "na",
                                      label: "N/A",
                                      activeCls:
                                        "bg-slate-700 text-white border-slate-700",
                                    },
                                  ].map((opt) => (
                                    <button
                                      key={opt.val}
                                      type="button"
                                      onClick={() =>
                                        handleChecklistSelect(
                                          activeCountry,
                                          itemKey,
                                          opt.val
                                        )
                                      }
                                      className={`px-3 py-1 text-xs font-bold rounded-md border transition-all ${
                                        selectedVal === opt.val
                                          ? opt.activeCls
                                          : "bg-white text-slate-500 border-slate-200 hover:border-slate-400"
                                      }`}
                                    >
                                      {opt.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )
                  );
                })()}
              </div>
            </div>
          )}

          {/* ================= NAVIGATION BUTTONS (STEPS 2, 3, 4) ================= */}
          {step > 1 && (
            <div className="p-6 border-t border-slate-200 bg-white flex justify-between items-center">
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="text-slate-600 font-bold px-6 py-3 rounded-lg hover:bg-slate-100 flex items-center gap-2 transition-all"
              >
                <ArrowLeft size={18} /> Back
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-md"
                >
                  Continue <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-blue-600/20"
                >
                  {loading ? "Submitting..." : "Complete Registration"}{" "}
                  <CheckCircle2 size={18} />
                </button>
              )}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default SellerRegistration;