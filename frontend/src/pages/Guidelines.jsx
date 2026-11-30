import { Link } from 'react-router-dom';
import LegalPage from '../components/LegalPage';
import { SITE } from '../config/site';

// Mirrors the signed Community Guidelines PDF (Mirinova Technologies Ltd,
// effective 20 December 2026). Keep the wording in step with the PDF: new
// accounts record the version they accepted.
export default function Guidelines() {
  return (
    <LegalPage
      title="Community Guidelines"
      updated="20 December 2026"
      intro={`YasTalk is a multilingual communication platform that lets individuals, traders and businesses talk through written messages, voice messages, and individual or group audio calls with real-time translation. At ${SITE.legalName} we want YasTalk to be a safe, respectful and accessible place for everyone. These guidelines set the standard of conduct expected of every YasTalk user. By using the platform, you agree to follow them together with our Terms of Service and Privacy Policy.`}
      sections={[
        {
          heading: 'Respect for other users',
          paragraphs: ['All users must communicate respectfully. The following behaviours are not permitted:'],
          list: [
            'Harassment, intimidation, and threats.',
            'Repeated insults and personal attacks.',
            'Remarks intended to humiliate or intimidate other users.',
            'Aggressive or abusive behaviour during individual or group calls.',
            'Any form of discrimination or abusive treatment toward other users.',
          ],
          after: [
            'We encourage respectful exchanges, even when users hold different opinions or speak different languages.',
          ],
        },
        {
          heading: 'Prohibited content',
          paragraphs: [
            'It is prohibited to use YasTalk to create, send, share, or promote illegal or dangerous content. This includes, in particular:',
          ],
          list: [
            'Threats of violence and encouragement to commit violent acts.',
            'Content related to criminal activities.',
            'Content intended to exploit, threaten, or endanger other people.',
            'Fraudulent or deceptive content.',
            'Content promoting illegal activities.',
            'Abusive content or content that infringes the rights of others.',
          ],
          after: [
            'Users are responsible for the content they post or transmit on YasTalk, within the limits provided by applicable law.',
          ],
        },
        {
          heading: 'Fraud and scam prevention',
          paragraphs: [
            'YasTalk must not be used to deceive or defraud other people. The following practices are prohibited:',
          ],
          list: [
            'Impersonation.',
            'Fake commercial offers.',
            'Fraudulent requests for money.',
            'Attempts to steal personal or financial information.',
            'Fake profiles created to deceive other users.',
            'Misleading or deceptive commercial activities.',
          ],
          after: ['Any user involved in fraudulent activities may be subject to appropriate action.'],
        },
        {
          heading: 'Responsible use of messages and calls',
          paragraphs: ['Users must use YasTalk features responsibly. In particular, it is prohibited to:'],
          list: [
            'Send unsolicited messages in bulk.',
            'Deliberately disrupt individual or group calls.',
            'Use the platform to continuously harass other users.',
            'Abuse translation or communication features.',
            'Use automated systems to disrupt the operation of YasTalk.',
            'Circumvent technical restrictions or security measures of the platform.',
          ],
        },
        {
          heading: 'Privacy protection',
          paragraphs: ['Users must respect the privacy of other members of the community. It is prohibited to:'],
          list: [
            "Share another person's personal information without authorization or another valid legal basis.",
            'Disclose private conversations for the purpose of harassing or harming someone.',
            'Record or distribute private communications in violation of applicable laws.',
            'Use information obtained on YasTalk to threaten, intimidate, or exploit other users.',
          ],
          after: ['Users must also comply with our Privacy Policy.'],
        },
        {
          heading: 'Use of artificial intelligence and translations',
          paragraphs: [
            'YasTalk uses artificial intelligence technologies to provide translation features for written messages, voice messages, and real-time calls.',
            'Users should keep in mind that automated translations may occasionally contain errors, inaccuracies, or differences in meaning.',
            'It is prohibited to intentionally use translation features to distort communications in order to deceive, threaten, or harm other people.',
            'Users should exercise caution when communicating important or sensitive information through automated translations.',
          ],
        },
        {
          heading: 'Reporting inappropriate behaviour',
          paragraphs: [
            'YasTalk encourages users to report behaviour that violates these guidelines. Where a reporting feature is available, users may report, in particular:',
          ],
          list: [
            'A suspicious account.',
            'Abusive messages.',
            'Threats or harassment.',
            'Fraudulent activities.',
            'Inappropriate behaviour during calls.',
          ],
          after: [
            `Reports will be reviewed by ${SITE.legalName} based on available information and applicable internal procedures.`,
            'Users must provide accurate information when submitting a report.',
          ],
        },
        {
          heading: 'Blocking users',
          paragraphs: [
            'Where this feature is available, users may block individuals with whom they no longer wish to communicate.',
            'Blocking helps limit unwanted interactions according to the features offered by YasTalk.',
            'This feature does not replace reporting serious or unlawful behavior.',
          ],
        },
        {
          heading: 'Moderation and disciplinary measures',
          paragraphs: [
            `${SITE.legalName} may review alleged violations of these guidelines. Depending on the nature, severity, and repetition of the violation, the following measures may be taken:`,
          ],
          list: [
            'A warning issued to the user.',
            'Removal or restriction of content where technically possible and legally justified.',
            'Temporary restriction of certain features.',
            'Temporary suspension of the account.',
            'Permanent closure of the account in the event of a serious or repeated violation.',
          ],
          after: [
            'Measures will be taken considering the circumstances, available evidence, and applicable legal obligations.',
          ],
        },
        {
          heading: 'Abusive reports',
          paragraphs: [
            'Users must not use the reporting system to harass other members, intentionally make false accusations, or disrupt the operation of YasTalk.',
            'Intentionally false or abusive reports may also be subject to appropriate action.',
          ],
        },
        {
          heading: 'Cooperation with competent authorities',
          paragraphs: [
            `${SITE.legalName} may cooperate with competent authorities where required by applicable law or when a valid legal request is received.`,
            'Any disclosure of personal data to authorities will be carried out in accordance with our Privacy Policy and applicable data protection laws.',
          ],
        },
        {
          heading: 'User responsibility',
          paragraphs: [
            'Each user is responsible for their conduct, communications, and use of their YasTalk account.',
            'Users must comply with these guidelines, the Terms of Service, the Privacy Policy, and applicable laws in their country.',
          ],
        },
        {
          heading: 'Changes to the community guidelines',
          paragraphs: [
            `${SITE.legalName} may update these guidelines to reflect changes in YasTalk, community needs, and legal requirements.`,
            'Any material change may be communicated to users through appropriate means.',
            'The updated version will be published on the website and made accessible within the application.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            `For any questions regarding these guidelines or to report a community safety issue, please contact ${SITE.legalName} at ${SITE.supportEmail}, or write to us at ${SITE.address}.`,
          ],
        },
      ]}
      footer={
        <p>
          Also read our <Link to="/privacy" className="font-semibold underline decoration-gold decoration-2 underline-offset-4">Privacy Policy</Link>{' '}
          and <Link to="/terms" className="font-semibold underline decoration-gold decoration-2 underline-offset-4">Terms and refund policy</Link>.
        </p>
      }
    />
  );
}
