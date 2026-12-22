import React, { useState, useEffect } from 'react';

const DESCRIPTION = `This project covers the annual platform access fee for the UNESCO OpenLearning platform (openlearning.unesco.org), which enables the hosting, distribution, and visibility of the online courses and MOOCs developed by the Section / Division / program concerned.

The OpenLearning platform provides end-to-end online course management capabilities, including content integration, learner enrolment, progress tracking, and certificate issuance. It is operated and maintained by the DBS Data & AI team under a shared services model available to all UNESCO sectors and programmes.

The annual contribution covers:
- infrastructure and hosting costs
- technical maintenance
- platform support
- data pipeline management`;

const RISKS_ASSUMPTIONS = `Assumptions:
- The programme will designate a focal point responsible for coordinating with the Data & AI team (DBS) throughout the onboarding process.
- Once the course space and access have been set up by the Data & AI team, the programme will create or import its course content autonomously, using the platform's tools and any guidance documentation provided.
- The programme has the internal capacity and resources to manage its course content on the platform without requiring content creation support from DBS.
- The platform fee is based on a full annual cycle. In the event of mid-year onboarding, a prorated amount will be calculated accordingly.

Risks:
- Insufficient internal capacity within the programme to create or manage course content may impact timelines and platform adoption.
- Course content not meeting platform requirements (format, structure, or metadata) may require rework by the programme before it can be published.`;

const INTERSECTORAL_LINKAGE = `This project relies on a clear division of responsibilities across three UNESCO entities:

Requesting programme: owns the course content. It is responsible for producing, importing, and maintaining its courses, ensuring their pedagogical quality, and promoting them to target audiences.

CPE (Communication and Publications): may provide editorial and visual support, contributing to the alignment of course materials with UNESCO's editorial standards and visual identity.

DBS Data & AI team: provides and operates the technical platform. This includes course space creation, user access management, infrastructure, maintenance, level 1 support, and data pipeline management.

This shared services arrangement fosters intersectoral collaboration by pooling a common technical infrastructure across sectors and programmes, while preserving each entity's ownership of its content. It contributes to a unified UNESCO presence in online learning and avoids the duplication of platform costs across the Organization.`;

const UNESCOOpenLearningAgreement = () => {
  const [showForm, setShowForm] = useState(true);
  const [formData, setFormData] = useState({
    projectName: '',
    sector: 'Education Sector (ED)',
    requestType: 'new',
    transactionId: '',
    sectionDivision: '',
    periodFrom: '',
    periodTo: '',
    contactName: '',
    contactEmail: '',
    buildingCosts: '',
    runningCosts: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const sanitizeFileName = (name) => {
    return name
      .replace(/[^a-zA-Z0-9\s-]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .substring(0, 50);
  };

  useEffect(() => {
    if (!showForm && formData.projectName) {
      const sanitizedName = sanitizeFileName(formData.projectName);
      document.title = `${sanitizedName} - UNESCO OpenLearning Project Agreement`;
    } else {
      document.title = 'UNESCO OpenLearning Agreement Generator';
    }
    return () => {
      document.title = 'UNESCO OpenLearning Agreement Generator';
    };
  }, [showForm, formData.projectName]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const currentYear = new Date().getFullYear();
  const proposalCode = `DBS/OLP/${currentYear}/${formData.transactionId}`;
  const requestTypeLabel = formData.requestType === 'new'
    ? 'New Access (first-time onboarding)'
    : 'Run Renewal (continuing access)';
  const hasBuildCost = (parseFloat(formData.buildingCosts) || 0) > 0;

  const isFormValid =
    formData.projectName &&
    formData.transactionId &&
    formData.transactionId.length === 3 &&
    formData.sectionDivision &&
    formData.periodFrom &&
    formData.periodTo &&
    formData.contactName &&
    formData.contactEmail &&
    formData.runningCosts;

  if (showForm) {
    return (
      <div className="max-w-3xl mx-auto bg-white p-8 font-sans">
        {/* Header */}
        <div className="bg-blue-600 text-white p-6 -mx-8 -mt-8 mb-8 rounded-b-lg">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">UNESCO - Data & AI Services</h1>
            <p className="text-blue-100">Open Learning Project Agreement</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
            <h2 className="font-semibold text-blue-800 mb-2">Quick Setup</h2>
            <p className="text-sm text-gray-700">Fill out the form below to generate your OpenLearning platform access agreement.</p>
          </div>

          {/* Project Information */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">📋 Project Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
                <input
                  type="text"
                  value={formData.projectName}
                  onChange={(e) => handleInputChange('projectName', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="ex. Addressing Students' Learning Gaps in Asia Pacific"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sector *</label>
                <select
                  value={formData.sector}
                  onChange={(e) => handleInputChange('sector', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Education Sector (ED)">Education Sector (ED)</option>
                  <option value="Culture Sector (CLT)">Culture Sector (CLT)</option>
                  <option value="Natural Sciences Sector (SC)">Natural Sciences Sector (SC)</option>
                  <option value="Social and Human Sciences Sector (SHS)">Social and Human Sciences Sector (SHS)</option>
                  <option value="Communication and Information Sector (CI)">Communication and Information Sector (CI)</option>
                  <option value="External Relations and Public Information Sector (ERI)">External Relations and Public Information Sector (ERI)</option>
                  <option value="Intergovernmental Oceanographic Commission (IOC)">Intergovernmental Oceanographic Commission (IOC)</option>
                  <option value="Administration and Management (ADM)">Administration and Management (ADM)</option>
                  <option value="Bureau of the Secretary-General (BSG)">Bureau of the Secretary-General (BSG)</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Request Type */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Request Type *</label>
              <div className="flex gap-4">
                <label className={`flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer flex-1 ${formData.requestType === 'new' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input
                    type="radio"
                    name="requestType"
                    value="new"
                    checked={formData.requestType === 'new'}
                    onChange={(e) => handleInputChange('requestType', e.target.value)}
                    className="text-blue-600"
                  />
                  <span className="text-sm font-medium">New Access (first-time onboarding)</span>
                </label>
                <label className={`flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer flex-1 ${formData.requestType === 'renewal' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input
                    type="radio"
                    name="requestType"
                    value="renewal"
                    checked={formData.requestType === 'renewal'}
                    onChange={(e) => handleInputChange('requestType', e.target.value)}
                    className="text-blue-600"
                  />
                  <span className="text-sm font-medium">Run Renewal (continuing access)</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID *</label>
                <input
                  type="text"
                  value={formData.transactionId}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === '' || /^\d{1,3}$/.test(value)) {
                      handleInputChange('transactionId', value);
                    }
                  }}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="ex. 042"
                  maxLength="3"
                />
                <p className="text-xs text-gray-500 mt-1">3-digit number — full ID: DBS/OLP/{currentYear}/042</p>
                {formData.transactionId && formData.transactionId.length !== 3 && (
                  <p className="text-xs text-red-600 mt-1">Transaction ID must be exactly 3 digits</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section / Division *</label>
                <input
                  type="text"
                  value={formData.sectionDivision}
                  onChange={(e) => handleInputChange('sectionDivision', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="ex. Section for Freedom of Expression and Safety of Journalists"
                />
                <p className="text-xs text-gray-500 mt-1">Unité précise à l'intérieur du secteur sélectionné (bureau, division, section).</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Period Covered — From *</label>
                <input
                  type="date"
                  value={formData.periodFrom}
                  onChange={(e) => handleInputChange('periodFrom', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Period Covered — To *</label>
                <input
                  type="date"
                  value={formData.periodTo}
                  onChange={(e) => handleInputChange('periodTo', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">👤 Contact Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Name *</label>
                <input
                  type="text"
                  value={formData.contactName}
                  onChange={(e) => handleInputChange('contactName', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="ex. Aguiar, Nina"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="ex. n.aguiar@unesco.org"
                />
              </div>
            </div>
          </div>

          {/* Budget Information */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">💰 Budget Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Onboarding / Setup Cost (USD)</label>
                <input
                  type="number"
                  value={formData.buildingCosts}
                  onChange={(e) => handleInputChange('buildingCosts', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="0"
                />
                <p className="text-xs text-gray-500 mt-1">Leave empty or 0 if there is no onboarding cost</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Annual Access Fee (USD) *</label>
                <input
                  type="number"
                  value={formData.runningCosts}
                  onChange={(e) => handleInputChange('runningCosts', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="2500"
                />
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="text-center">
            <button
              onClick={() => setShowForm(false)}
              disabled={!isFormValid}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Generate Project Agreement
            </button>
            <p className="text-xs text-gray-500 mt-2">All required fields (*) must be filled</p>
          </div>
        </div>
      </div>
    );
  }

  // Generated Proposal View
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 font-sans text-gray-800">
      {/* Edit Button */}
      <div className="text-right mb-4 no-print">
        <button
          onClick={() => setShowForm(true)}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors text-sm"
        >
          ← Edit Information
        </button>
      </div>

      {/* Header */}
      <div className="bg-blue-600 text-white p-6 -mx-8 -mt-8 mb-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">UNESCO - Data & AI Services</h1>
          <p className="text-blue-100">Open Learning Project Agreement</p>
        </div>
      </div>

      {/* Proposal Code */}
      <div className="text-center mb-6">
        <p className="text-gray-400 text-sm font-mono">{proposalCode}</p>
      </div>

      {/* About This Agreement */}
      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6 rounded-r-lg">
        <h2 className="text-base font-semibold text-blue-800 mb-2">About This Agreement</h2>
        <p className="text-xs text-gray-700 mb-2">
          UNESCO's DBS operates the OpenLearning platform (openlearning.unesco.org) as a shared digital service for all UNESCO sectors and programmes. The platform enables the hosting, delivery, and management of online courses and MOOCs.
        </p>
        <p className="text-xs text-gray-700">
          This agreement formalizes the <strong>annual platform access fee</strong> for the requesting section or programme, covering the period indicated below.
        </p>
      </div>

      {/* Section 1: Project Details */}
      <div className="mb-4">
        <div className="bg-blue-600 text-white p-2 font-semibold text-xs mb-3 rounded">
          📋 Project Details
        </div>

        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <div className="font-semibold text-blue-700 text-xs mb-1">Project Name:</div>
            <div className="border-b border-gray-300 pb-1 min-h-5 text-xs">{formData.projectName}</div>
          </div>
          <div>
            <div className="font-semibold text-blue-700 text-xs mb-1">Sector:</div>
            <div className="border-b border-gray-300 pb-1 min-h-5 text-xs">{formData.sector}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <div className="font-semibold text-blue-700 text-xs mb-1">Request Type:</div>
            <div className="border-b border-gray-300 pb-1 min-h-5 text-xs">{requestTypeLabel}</div>
          </div>
          <div>
            <div className="font-semibold text-blue-700 text-xs mb-1">Section / Division:</div>
            <div className="border-b border-gray-300 pb-1 min-h-5 text-xs">{formData.sectionDivision}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <div className="font-semibold text-blue-700 text-xs mb-1">Period Covered — From:</div>
            <div className="border-b border-gray-300 pb-1 min-h-5 text-xs">{formatDate(formData.periodFrom)}</div>
          </div>
          <div>
            <div className="font-semibold text-blue-700 text-xs mb-1">Period Covered — To:</div>
            <div className="border-b border-gray-300 pb-1 min-h-5 text-xs">{formatDate(formData.periodTo)}</div>
          </div>
        </div>

        {/* Hardcoded Description */}
        <div className="mb-3">
          <div className="font-semibold text-blue-700 text-xs mb-1">Project Description:</div>
          <div className="border border-gray-300 p-2 text-xs rounded whitespace-pre-wrap">{DESCRIPTION}</div>
        </div>

        {/* Hardcoded Risks & Assumptions */}
        <div className="mb-3">
          <div className="font-semibold text-blue-700 text-xs mb-1">Risks & Assumptions:</div>
          <div className="border border-gray-300 p-2 text-xs rounded whitespace-pre-wrap">{RISKS_ASSUMPTIONS}</div>
        </div>

        {/* Hardcoded Intersectoral Linkage */}
        <div className="mb-3">
          <div className="font-semibold text-blue-700 text-xs mb-1">Intersectoral Linkage:</div>
          <div className="border border-gray-300 p-2 text-xs rounded whitespace-pre-wrap">{INTERSECTORAL_LINKAGE}</div>
        </div>
      </div>

      {/* Section 2: Contact */}
      <div className="mb-4">
        <div className="bg-blue-600 text-white p-2 font-semibold text-xs mb-3 rounded">
          👤 Project Contact
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="font-semibold text-blue-700 text-xs mb-1">Contact person:</div>
            <div className="border-b border-gray-300 pb-1 min-h-5 text-xs">{formData.contactName}</div>
          </div>
          <div>
            <div className="font-semibold text-blue-700 text-xs mb-1">Email:</div>
            <div className="border-b border-gray-300 pb-1 min-h-5 text-xs">{formData.contactEmail}</div>
          </div>
        </div>
      </div>

      {/* Section 3: Budget */}
      <div className="mb-4">
        <div className="bg-blue-600 text-white p-2 font-semibold text-xs mb-3 rounded">
          💰 Project Investment
        </div>

        {/* Onboarding Cost Table — only shown when > 0 */}
        {hasBuildCost && (
          <div className="mb-3">
            <h4 className="text-xs font-semibold text-gray-700 mb-2">Onboarding / Setup Cost</h4>
            <table className="w-full border-collapse mb-3 rounded overflow-hidden shadow-sm">
              <thead>
                <tr>
                  <th className="border border-gray-300 p-2 bg-blue-100 font-semibold text-blue-700 text-left text-xs"></th>
                  <th className="border border-gray-300 p-2 bg-blue-100 font-semibold text-blue-700 text-right text-xs">Cost (USD)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 p-2 text-xs">Platform onboarding and setup</td>
                  <td className="border border-gray-300 p-2 text-right font-semibold text-xs">${(parseFloat(formData.buildingCosts) || 0).toLocaleString('en-US')}</td>
                </tr>
                <tr className="bg-blue-50">
                  <td className="border border-gray-300 p-2 font-bold text-xs">Total Onboarding Cost</td>
                  <td className="border border-gray-300 p-2 text-right font-bold text-sm">${(parseFloat(formData.buildingCosts) || 0).toLocaleString('en-US')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Annual Access Fee Table */}
        <div className="mb-3">
          <h4 className="text-xs font-semibold text-gray-700 mb-2">
            Annual Access Fee — {formatDate(formData.periodFrom)} to {formatDate(formData.periodTo)}
          </h4>
          <table className="w-full border-collapse mb-3 rounded overflow-hidden shadow-sm">
            <thead>
              <tr>
                <th className="border border-gray-300 p-2 bg-blue-100 font-semibold text-blue-700 text-left text-xs"></th>
                <th className="border border-gray-300 p-2 bg-blue-100 font-semibold text-blue-700 text-right text-xs">Cost (USD)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-2 text-xs">Annual platform access fee</td>
                <td className="border border-gray-300 p-2 text-right font-semibold text-xs">${(parseFloat(formData.runningCosts) || 0).toLocaleString('en-US')}</td>
              </tr>
              <tr className="bg-blue-50">
                <td className="border border-gray-300 p-2 font-bold text-xs">Total Annual Access Fee</td>
                <td className="border border-gray-300 p-2 text-right font-bold text-sm">${(parseFloat(formData.runningCosts) || 0).toLocaleString('en-US')}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="border border-gray-300 p-3 text-xs rounded bg-gray-50">
          <p className="text-gray-700">The annual access fee is renewed each year for the period indicated. The fee may be subject to adjustment and will be communicated with advance notice. In the event of mid-year onboarding, a prorated amount will be calculated accordingly.</p>
        </div>
      </div>

      {/* Section 4: Next Steps */}
      <div className="mb-4">
        <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
          <h3 className="text-blue-800 font-bold text-sm mb-2">Ready to start? Here's what happens next:</h3>

          <div className="space-y-2 text-xs">
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</span>
              <div>
                <div className="font-semibold">Sign this agreement</div>
                <div className="text-gray-600">Both you and our team sign below</div>
              </div>
            </div>

            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</span>
              <div>
                <div className="font-semibold">Complete the reinvoicing</div>
                <div className="text-gray-600">Complete the reinvoicing and fill in the Reinvoicing Number below</div>
              </div>
            </div>

            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</span>
              <div>
                <div className="font-semibold">DBS sets up your course space!</div>
                <div className="text-gray-600">Platform access setup begins within 1 week of receiving your reinvoicing number</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-2 mt-3 rounded">
            <div className="flex items-center">
              <span className="text-blue-600 mr-2 text-xs">📝</span>
              <div className="text-blue-800 font-semibold text-xs">Timeline Information:</div>
            </div>
            <div className="text-blue-700 text-xs mt-1">
              For smooth onboarding, please complete the reinvoicing at least <strong>1 week before</strong> your access start date of {formatDate(formData.periodFrom)}.
            </div>
          </div>
        </div>
      </div>

      {/* Section 5: Approval */}
      <div className="mb-4">
        <div className="bg-blue-600 text-white p-2 font-semibold text-xs mb-3 rounded">
          📝 Approval
        </div>

        <div className="border-2 border-blue-400 p-3 mb-4 rounded-lg">
          <p className="mb-4 text-xs">By signing below, we agree to the platform access terms and the budget outlined above.</p>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="border-b-2 border-gray-400 mb-2 h-1"></div>
              <div className="text-xs text-gray-600 mb-4">Sector Representative</div>
              <div className="text-xs space-y-2">
                <div><span className="font-semibold">Name:</span> ________________________________</div>
                <div><span className="font-semibold">Date:</span> ________________________________</div>
              </div>
            </div>

            <div>
              <div className="border-b-2 border-gray-400 mb-2 h-1"></div>
              <div className="text-xs text-gray-600 mb-4">DBS Representative</div>
              <div className="text-xs space-y-2">
                <div><span className="font-semibold">Name:</span> ________________________________</div>
                <div><span className="font-semibold">Date:</span> ________________________________</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-2 border-blue-500 p-3 rounded-lg bg-blue-50 mb-4">
          <h3 className="text-blue-800 font-bold mb-3 flex items-center text-xs">
            <span className="mr-2">💼</span>
            Reinvoicing
          </h3>

          <div className="bg-white border-2 border-blue-600 p-3 rounded">
            <p className="text-xs text-gray-700 mb-2">
              The reinvoicing must be performed under the category <strong>Data and AI Services (EUR & USD)</strong> with fund reservation under GL account <strong className="text-blue-700">6034036</strong>.
            </p>
            <p className="text-xs text-gray-700 mb-3">
              Please enter <strong className="text-blue-700">{proposalCode}</strong> as the Assignment.
            </p>

            <div className="border-t-2 border-blue-200 pt-3 mt-3">
              <p className="text-xs text-gray-700 mb-2 font-semibold">
                Once the reinvoicing is complete, please provide the Reinvoicing Number:
              </p>
              <div className="bg-gray-50 border-2 border-blue-600 p-2 min-h-10 rounded"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-blue-600 text-white text-center p-4 -mx-8 text-xs">
        UNESCO Data & AI Services - DBS
      </div>

      {/* Print Instruction */}
      <div className="text-center mt-8 p-4 bg-gray-100 rounded no-print">
        <p className="text-gray-600 text-sm">
          📄 <strong>Ready to finalize?</strong> Use Ctrl+P (Cmd+P on Mac) to print or save as PDF
        </p>
      </div>
    </div>
  );
};

export default UNESCOOpenLearningAgreement;
