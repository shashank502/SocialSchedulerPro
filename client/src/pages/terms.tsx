import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function Terms() {
  return (
    <MainLayout>
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-8">Terms & Policies</h1>
            
            <Card>
              <CardContent className="p-0">
                <Tabs defaultValue="terms" className="w-full">
                  <TabsList className="w-full rounded-none">
                    <TabsTrigger value="terms" className="flex-1">Terms of Service</TabsTrigger>
                    <TabsTrigger value="privacy" className="flex-1">Privacy Policy</TabsTrigger>
                    <TabsTrigger value="cookies" className="flex-1">Cookie Policy</TabsTrigger>
                  </TabsList>
                  
                  {/* Terms of Service */}
                  <TabsContent value="terms" className="p-6">
                    <div className="prose max-w-none">
                      <h2>Terms of Service</h2>
                      <p className="text-gray-500 mb-4">Last updated: June 1, 2023</p>
                      
                      <p>
                        Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the PostMaster website and service operated by PostMaster, Inc.
                      </p>
                      
                      <p>
                        Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. 
                        These Terms apply to all visitors, users and others who access or use the Service.
                      </p>
                      
                      <p>
                        By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.
                      </p>
                      
                      <Separator className="my-6" />
                      
                      <h3>1. Accounts</h3>
                      <p>
                        When you create an account with us, you must provide accurate, complete, and current information at all times. 
                        Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
                      </p>
                      
                      <p>
                        You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password, 
                        whether your password is with our Service or a third-party service.
                      </p>
                      
                      <p>
                        You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or 
                        unauthorized use of your account.
                      </p>
                      
                      <h3>2. Subscriptions</h3>
                      <p>
                        Some parts of the Service are billed on a subscription basis. You will be billed in advance on a recurring basis, depending on the type of 
                        subscription plan you select.
                      </p>
                      
                      <p>
                        At the end of each period, your subscription will automatically renew under the exact same conditions unless you cancel it or PostMaster, Inc. 
                        cancels it.
                      </p>
                      
                      <p>
                        You may cancel your subscription either through your online account management page or by contacting PostMaster, Inc. customer support team.
                      </p>
                      
                      <h3>3. Content</h3>
                      <p>
                        Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material. 
                        You are responsible for the content that you post to the Service, including its legality, reliability, and appropriateness.
                      </p>
                      
                      <p>
                        By posting content to the Service, you grant us the right to use, modify, publicly perform, publicly display, reproduce, and distribute such 
                        content on and through the Service. You retain any and all of your rights to any content you submit, post or display on or through the Service 
                        and you are responsible for protecting those rights.
                      </p>
                      
                      <h3>4. Limitation Of Liability</h3>
                      <p>
                        In no event shall PostMaster, Inc., nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, 
                        incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible 
                        losses, resulting from your access to or use of or inability to access or use the Service.
                      </p>
                      
                      <h3>5. Changes</h3>
                      <p>
                        We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide 
                        at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                      </p>
                      
                      <h3>6. Contact Us</h3>
                      <p>
                        If you have any questions about these Terms, please contact us at legal@postmaster.com.
                      </p>
                    </div>
                  </TabsContent>
                  
                  {/* Privacy Policy */}
                  <TabsContent value="privacy" className="p-6">
                    <div className="prose max-w-none">
                      <h2>Privacy Policy</h2>
                      <p className="text-gray-500 mb-4">Last updated: June 1, 2023</p>
                      
                      <p>
                        PostMaster, Inc. ("us", "we", or "our") operates the PostMaster website (the "Service").
                      </p>
                      
                      <p>
                        This page informs you of our policies regarding the collection, use, and disclosure of Personal Information when you use our Service.
                      </p>
                      
                      <p>
                        We will not use or share your information with anyone except as described in this Privacy Policy.
                      </p>
                      
                      <Separator className="my-6" />
                      
                      <h3>1. Information Collection and Use</h3>
                      <p>
                        While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. 
                        Personally identifiable information may include, but is not limited to, your email address, name, phone number, postal address ("Personal Information").
                      </p>
                      
                      <h3>2. Data Storage</h3>
                      <p>
                        We collect and store data necessary to provide our services. This includes account information, social media connections, posts, 
                        schedules, and analytics data. We maintain appropriate safeguards to ensure the security of your data.
                      </p>
                      
                      <h3>3. Log Data</h3>
                      <p>
                        We collect information that your browser sends whenever you visit our Service ("Log Data"). This Log Data may include information such as your 
                        computer's Internet Protocol ("IP") address, browser type, browser version, the pages of our Service that you visit, the time and date of your 
                        visit, the time spent on those pages and other statistics.
                      </p>
                      
                      <h3>4. Cookies</h3>
                      <p>
                        Cookies are files with a small amount of data, which may include an anonymous unique identifier. Cookies are sent to your browser from a web site 
                        and stored on your computer's hard drive.
                      </p>
                      
                      <p>
                        We use "cookies" to collect information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, 
                        if you do not accept cookies, you may not be able to use some portions of our Service.
                      </p>
                      
                      <h3>5. Service Providers</h3>
                      <p>
                        We may employ third-party companies and individuals to facilitate our Service, to provide the Service on our behalf, to perform Service-related 
                        services or to assist us in analyzing how our Service is used.
                      </p>
                      
                      <p>
                        These third parties have access to your Personal Information only to perform these tasks on our behalf and are obligated not to disclose or use 
                        it for any other purpose.
                      </p>
                      
                      <h3>6. Security</h3>
                      <p>
                        The security of your Personal Information is important to us, but remember that no method of transmission over the Internet, or method of electronic 
                        storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Information, we cannot guarantee its absolute security.
                      </p>
                      
                      <h3>7. International Transfer</h3>
                      <p>
                        Your information, including Personal Information, may be transferred to — and maintained on — computers located outside of your state, province, 
                        country or other governmental jurisdiction where the data protection laws may differ from those from your jurisdiction.
                      </p>
                      
                      <h3>8. Links To Other Sites</h3>
                      <p>
                        Our Service may contain links to other sites that are not operated by us. If you click on a third party link, you will be directed to that third 
                        party's site. We strongly advise you to review the Privacy Policy of every site you visit.
                      </p>
                      
                      <p>
                        We have no control over, and assume no responsibility for the content, privacy policies or practices of any third party sites or services.
                      </p>
                      
                      <h3>9. Children's Privacy</h3>
                      <p>
                        Our Service does not address anyone under the age of 13 ("Children").
                      </p>
                      
                      <p>
                        We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you are aware that your 
                        Children has provided us with Personal Information, please contact us. If we discover that a Children under 13 has provided us with Personal Information, 
                        we will delete such information from our servers immediately.
                      </p>
                      
                      <h3>10. Changes To This Privacy Policy</h3>
                      <p>
                        We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
                      </p>
                      
                      <p>
                        You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
                      </p>
                      
                      <h3>11. Contact Us</h3>
                      <p>
                        If you have any questions about this Privacy Policy, please contact us at privacy@postmaster.com.
                      </p>
                    </div>
                  </TabsContent>
                  
                  {/* Cookie Policy */}
                  <TabsContent value="cookies" className="p-6">
                    <div className="prose max-w-none">
                      <h2>Cookie Policy</h2>
                      <p className="text-gray-500 mb-4">Last updated: June 1, 2023</p>
                      
                      <p>
                        PostMaster, Inc. ("us", "we", or "our") uses cookies on the PostMaster website (the "Service"). By using the Service, you consent to the use of cookies.
                      </p>
                      
                      <p>
                        Our Cookies Policy explains what cookies are, how we use cookies, how third-parties we may partner with may use cookies on the Service, your choices regarding cookies and further information about cookies.
                      </p>
                      
                      <Separator className="my-6" />
                      
                      <h3>1. What are cookies</h3>
                      <p>
                        Cookies are small pieces of text sent to your web browser by a website you visit. A cookie file is stored in your web browser and allows the Service or a third-party to recognize you and make your next visit easier and the Service more useful to you.
                      </p>
                      
                      <p>
                        Cookies can be "persistent" or "session" cookies. Persistent cookies remain on your personal computer or mobile device when you go offline, while session cookies are deleted as soon as you close your web browser.
                      </p>
                      
                      <h3>2. How PostMaster uses cookies</h3>
                      <p>
                        When you use and access the Service, we may place a number of cookie files in your web browser.
                      </p>
                      
                      <p>
                        We use cookies for the following purposes:
                      </p>
                      
                      <ul>
                        <li>To enable certain functions of the Service</li>
                        <li>To provide analytics</li>
                        <li>To store your preferences</li>
                        <li>To enable advertisements delivery, including behavioral advertising</li>
                      </ul>
                      
                      <p>
                        We use both session and persistent cookies on the Service and we use different types of cookies to run the Service:
                      </p>
                      
                      <ul>
                        <li>Essential cookies. We may use essential cookies to authenticate users and prevent fraudulent use of user accounts.</li>
                        <li>Preferences cookies. We may use preferences cookies to remember information that changes the way the Service behaves or looks, such as the "remember me" functionality of a registered user or a user's language preference.</li>
                        <li>Analytics cookies. We may use analytics cookies to track information how the Service is used so that we can make improvements. We may also use analytics cookies to test new advertisements, pages, features or new functionality of the Service to see how our users react to them.</li>
                        <li>Advertising cookies. These type of cookies are used to deliver advertisements on and through the Service and track the performance of these advertisements. These cookies may also be used to enable third-party advertising networks to deliver targeted advertisements to you.</li>
                      </ul>
                      
                      <h3>3. Third-party cookies</h3>
                      <p>
                        In addition to our own cookies, we may also use various third-parties cookies to report usage statistics of the Service, deliver advertisements on and through the Service, and so on.
                      </p>
                      
                      <h3>4. What are your choices regarding cookies</h3>
                      <p>
                        If you'd like to delete cookies or instruct your web browser to delete or refuse cookies, please visit the help pages of your web browser.
                      </p>
                      
                      <p>
                        Please note, however, that if you delete cookies or refuse to accept them, you might not be able to use all of the features we offer, you may not be able to store your preferences, and some of our pages might not display properly.
                      </p>
                      
                      <h3>5. Where can you find more information about cookies</h3>
                      <p>
                        You can learn more about cookies and the following third-party websites:
                      </p>
                      
                      <ul>
                        <li>AllAboutCookies: <a href="http://www.allaboutcookies.org/" target="_blank" rel="noopener noreferrer">http://www.allaboutcookies.org/</a></li>
                        <li>Network Advertising Initiative: <a href="http://www.networkadvertising.org/" target="_blank" rel="noopener noreferrer">http://www.networkadvertising.org/</a></li>
                      </ul>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
