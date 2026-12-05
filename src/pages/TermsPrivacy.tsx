import React from 'react';
import VisitorInfoWrapper from '../components/VisitorInfoWrapper';

const TermsPrivacy: React.FC = () => {
  return (
    <VisitorInfoWrapper>
      <div className="bg-white">
        <div className="pt-2">
          <div className="py-4 px-4 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Terms of Service */}
                <div className="bg-white border border-gray-200 p-4">
                  <h2 className="text-gray-800 text-sm font-medium tracking-[2px] mb-3 text-center border-b border-gray-200 pb-2">TERMS OF SERVICE</h2>
                  <div className="text-xs text-gray-700 leading-tight space-y-2">
                    
                    <div>
                      <h3 className="font-medium text-xs mb-1">1. ACCEPTANCE OF TERMS</h3>
                      <p>By accessing and using THE STIMSON's business intelligence services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">2. DESCRIPTION OF SERVICE</h3>
                      <p>THE STIMSON provides comprehensive business intelligence solutions including data integration, analytics, visualization, custom development, and consulting services. Our services include Power BI dashboards, AI assistants, Google Earth visualizations, and custom analytics solutions.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">3. PAYMENT TERMS</h3>
                      <p>All payments are due only after services have been performed. Payment terms vary by plan:</p>
                      <ul className="list-disc ml-4 mt-1 space-y-1">
                        <li>Subscription plans: Paid in advance according to selected billing cycle</li>
                        <li>Flexible plan: Initial setup fee followed by hourly billing</li>
                        <li>Modular plan: Weekly billing for selected modules</li>
                        <li>Complete solution: One-time payment upon completion</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">4. USER RESPONSIBILITIES</h3>
                      <p>You are responsible for:</p>
                      <ul className="list-disc ml-4 mt-1 space-y-1">
                        <li>Providing accurate and complete data for analysis</li>
                        <li>Maintaining the confidentiality of your account credentials</li>
                        <li>Using the service in compliance with applicable laws</li>
                        <li>Respecting intellectual property rights</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">5. INTELLECTUAL PROPERTY</h3>
                      <p>All custom developments, dashboards, and analytics solutions created by THE STIMSON remain the intellectual property of the client upon full payment. THE STIMSON retains rights to methodologies, frameworks, and general business intelligence practices.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">6. DATA SECURITY</h3>
                      <p>THE STIMSON implements enterprise-grade security measures to protect your data. We use advanced encryption, secure cloud infrastructure, and strict access controls. However, no method of transmission over the internet is 100% secure.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">7. SERVICE AVAILABILITY</h3>
                      <p>While we strive for 99.9% uptime, THE STIMSON does not guarantee uninterrupted service availability. Scheduled maintenance will be communicated in advance. We are not liable for service interruptions beyond our control.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">8. LIMITATION OF LIABILITY</h3>
                      <p>THE STIMSON's liability is limited to the amount paid for services in the 12 months preceding the claim. We are not liable for indirect, incidental, special, or consequential damages arising from the use of our services.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">9. TERMINATION</h3>
                      <p>Either party may terminate the service agreement with 30 days written notice. Upon termination, you will receive all deliverables completed to date. Subscription fees are non-refundable except as required by law.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">10. MODIFICATIONS</h3>
                      <p>THE STIMSON reserves the right to modify these terms at any time. Changes will be effective immediately upon posting. Continued use of the service constitutes acceptance of modified terms.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">11. GOVERNING LAW</h3>
                      <p>These terms are governed by the laws of New York State. Any disputes will be resolved through binding arbitration in New York County, New York.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">12. CONTACT INFORMATION</h3>
                      <p>For questions regarding these terms, contact:</p>
                      <p>THE STIMSON<br />
                      2205 3rd Avenue #4B<br />
                      New York, NY 10035<br />
                      Email: fstimson@thestimson.com<br />
                      Phone: 917-301-9502</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">13. ENTIRE AGREEMENT</h3>
                      <p>These terms constitute the entire agreement between you and THE STIMSON regarding the use of our services, superseding any prior agreements or understandings.</p>
                    </div>

                    <p className="text-xs text-gray-500 mt-3 pt-2 border-t border-gray-200">Last updated: January 2025</p>
                  </div>
                </div>

                {/* Privacy Policy */}
                <div className="bg-white border border-gray-200 p-4">
                  <h2 className="text-gray-800 text-sm font-medium tracking-[2px] mb-3 text-center border-b border-gray-200 pb-2">PRIVACY POLICY</h2>
                  <div className="text-xs text-gray-700 leading-tight space-y-2">
                    
                    <div>
                      <h3 className="font-medium text-xs mb-1">1. INFORMATION WE COLLECT</h3>
                      <p>We collect information you provide directly to us, such as:</p>
                      <ul className="list-disc ml-4 mt-1 space-y-1">
                        <li>Contact information (name, email, phone, address)</li>
                        <li>Business data provided for analysis</li>
                        <li>Account credentials and preferences</li>
                        <li>Payment and billing information</li>
                        <li>Communications with our support team</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">2. HOW WE USE YOUR INFORMATION</h3>
                      <p>We use collected information to:</p>
                      <ul className="list-disc ml-4 mt-1 space-y-1">
                        <li>Provide business intelligence services</li>
                        <li>Create custom dashboards and analytics</li>
                        <li>Process payments and maintain accounts</li>
                        <li>Communicate about services and support</li>
                        <li>Improve our services and develop new features</li>
                        <li>Comply with legal obligations</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">3. INFORMATION SHARING</h3>
                      <p>We do not sell, trade, or rent your personal information. We may share information only in these limited circumstances:</p>
                      <ul className="list-disc ml-4 mt-1 space-y-1">
                        <li>With your explicit consent</li>
                        <li>To comply with legal requirements</li>
                        <li>To protect our rights and safety</li>
                        <li>With trusted service providers under strict confidentiality agreements</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">4. DATA SECURITY</h3>
                      <p>We implement comprehensive security measures including:</p>
                      <ul className="list-disc ml-4 mt-1 space-y-1">
                        <li>End-to-end encryption for data transmission</li>
                        <li>Encrypted data storage in secure cloud infrastructure</li>
                        <li>Multi-factor authentication for account access</li>
                        <li>Regular security audits and monitoring</li>
                        <li>Strict access controls and employee training</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">5. DATA RETENTION</h3>
                      <p>We retain your information only as long as necessary to provide services and comply with legal obligations. Business data is typically retained for the duration of the service agreement plus 7 years for business records. Personal information is deleted upon request unless required for legal compliance.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">6. YOUR RIGHTS</h3>
                      <p>You have the right to:</p>
                      <ul className="list-disc ml-4 mt-1 space-y-1">
                        <li>Access your personal information</li>
                        <li>Correct inaccurate information</li>
                        <li>Request deletion of your information</li>
                        <li>Object to processing of your information</li>
                        <li>Data portability (receive your data in a structured format)</li>
                        <li>Withdraw consent where applicable</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">7. COOKIES AND TRACKING</h3>
                      <p>We use cookies and similar technologies to:</p>
                      <ul className="list-disc ml-4 mt-1 space-y-1">
                        <li>Maintain your login session</li>
                        <li>Remember your preferences</li>
                        <li>Analyze website usage and performance</li>
                        <li>Provide personalized content</li>
                      </ul>
                      <p>You can control cookie settings through your browser preferences.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">8. THIRD-PARTY SERVICES</h3>
                      <p>Our services may integrate with third-party platforms (Power BI, Google Earth, etc.). These integrations are governed by the respective privacy policies of those services. We recommend reviewing their privacy practices.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">9. INTERNATIONAL TRANSFERS</h3>
                      <p>Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with applicable data protection laws.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">10. CHILDREN'S PRIVACY</h3>
                      <p>Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children under 18. If we become aware of such collection, we will take steps to delete the information promptly.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">11. CHANGES TO THIS POLICY</h3>
                      <p>We may update this privacy policy periodically. Material changes will be communicated via email or prominent notice on our website. Continued use of our services constitutes acceptance of the updated policy.</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">12. CONTACT US</h3>
                      <p>For privacy-related questions or to exercise your rights, contact:</p>
                      <p>THE STIMSON Privacy Officer<br />
                      2205 3rd Avenue #4B<br />
                      New York, NY 10035<br />
                      Email: fstimson@thestimson.com<br />
                      Phone: 917-301-9502</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-xs mb-1">13. GDPR COMPLIANCE</h3>
                      <p>For EU residents, we comply with GDPR requirements. Our lawful basis for processing includes consent, contract performance, legal obligations, and legitimate interests. You may contact our Data Protection Officer at the above address for GDPR-specific inquiries.</p>
                    </div>

                    <p className="text-xs text-gray-500 mt-3 pt-2 border-t border-gray-200">Last updated: January 2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </VisitorInfoWrapper>
  );
};

export default TermsPrivacy;