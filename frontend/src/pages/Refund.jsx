import LegalPage from '../components/LegalPage';

export default function Refund() {
  return (
    <LegalPage
      title="Refund and cancellation policy"
      updated="20 December 2026"
      intro="This policy explains the terms and conditions applicable to subscription cancellations and refund requests for the services offered by Yas Talk."
      sections={[
        {
          heading: 'Yas Talk subscriptions',
          paragraphs: [
            'Yas Talk is a communication platform providing features such as translation of written messages, voice messages and real-time audio calls.',
            'Yas Talk may offer Free, Premium and Premium Plus plans. When you subscribe to a paid plan, you receive the features and usage quotas corresponding to the selected plan, as shown at the time of purchase.',
            'Subscriptions may renew automatically where that option is provided and clearly disclosed at the time of subscription.',
          ],
        },
        {
          heading: 'Cancelling a subscription',
          paragraphs: [
            'You may cancel the renewal of your subscription at any time. Cancelling renewal disables automatic renewal and does not, by itself, delete your Yas Talk account.',
            'You generally retain access to paid benefits until the end of the billing period already paid for, subject to your payment provider. At the end of that period, the account reverts to the features of the free plan, if available.',
          ],
        },
        {
          heading: 'Cancellation by payment method',
          list: [
            'Google Play: manage and cancel renewal from your Google Play account.',
            'Apple App Store: manage and cancel renewal from your Apple account settings.',
            'Yas Talk website: request renewal cancellation from your account when the feature is available, or contact info@yastalk.com.',
          ],
          paragraphs: [
            'Uninstalling the application does not constitute cancellation.',
          ],
        },
        {
          heading: 'Refund policy',
          paragraphs: [
            'Payments for subscriptions and digital services do not automatically entitle you to a refund. Each request is reviewed individually under applicable law and the rules of the payment platform used.',
          ],
          list: [
            'Duplicate payment made by mistake.',
            'An unauthorized payment, following verification.',
            'A payment made where the purchased service was not provided due to a technical issue attributable to Yas Talk.',
            'A confirmed billing error.',
            'Another situation where a refund is required by applicable law.',
          ],
          paragraphs: [
            'Cancelling a subscription does not automatically trigger a refund for a billing period already paid.',
          ],
        },
        {
          heading: 'Google Play and Apple App Store purchases',
          paragraphs: [
            'For purchases made through Google Play or the Apple App Store, submit refund requests directly to the relevant platform under its procedures and policies. Yas Talk may assist with purchase-related issues, but the refund decision depends on the platform.',
          ],
        },
        {
          heading: 'Additional translation packages',
          paragraphs: [
            'Yas Talk may offer additional packages, such as translated call-minute packages valid for seven days. These packages are add-on purchases and do not constitute a monthly subscription.',
          ],
          list: [
            'An additional package becomes valid after payment confirmation and activation.',
            'Unless stated otherwise, its validity period is seven days.',
            'It expires automatically at the end of that period and does not renew.',
            'Unused minutes are generally not rolled over.',
          ],
          paragraphs: [
            'Refund requests for additional packages are reviewed under the same principles as other digital purchases and applicable legal provisions.',
          ],
        },
        {
          heading: 'Technical issues and service interruptions',
          paragraphs: [
            'If a technical issue prevents you from using a paid service, contact info@yastalk.com. Depending on the circumstances, we may resolve the issue, restore affected quotas, offer an alternative solution, or review a refund request where justified or required by law.',
          ],
        },
        {
          heading: 'How to request a refund',
          paragraphs: [
            'For a payment made directly to Yas Talk, email info@yastalk.com. Include the email address associated with your account, the payment date and amount, the payment method, proof of payment or a transaction reference, and an explanation of the request.',
            'We may request additional information to verify the transaction.',
          ],
        },
        {
          heading: 'Processing refund requests',
          paragraphs: [
            'Mirinova Technologies Ltd reviews each refund request individually. No fixed processing or refund timeframe is guaranteed. Processing depends on the complexity of the case, necessary verification and the procedures of the payment provider or platform.',
            'You will be informed of the status of a request when appropriate. Approved refunds are processed according to the procedures and applicable timelines of the payment method used.',
          ],
        },
        {
          heading: 'Abuse prevention',
          paragraphs: [
            'Mirinova Technologies Ltd may review requests showing signs of fraud, abusive payments or fraudulent service use. This provision does not limit statutory consumer rights.',
          ],
        },
        {
          heading: 'Consumer rights',
          paragraphs: [
            'This policy does not remove, limit or exclude rights that users may have under applicable consumer protection laws. Any cancellation or refund right granted by applicable law remains applicable.',
          ],
        },
        {
          heading: 'Changes to this policy',
          paragraphs: [
            'Mirinova Technologies Ltd may update this policy to reflect changes in Yas Talk services, payment methods or legal requirements. Material changes will be communicated through appropriate channels and published on the Yas Talk website and in the application.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            'Mirinova Technologies Ltd',
            'Vumira House, Mchumbi Road, Starehe District, Nairobi, Kenya',
            'Email: info@yastalk.com',
            'Website: https://yastalk.com',
          ],
        },
      ]}
    />
  );
}
