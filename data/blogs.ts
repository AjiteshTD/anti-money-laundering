
export type Blog = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  featured: boolean;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const blogs: Blog[] = [
  {
    id: 1,
    slug: "understanding-aml-compliance",
    title: "Understanding AML Compliance: A Complete Guide for Businesses",
    excerpt:
      "Discover the fundamentals of Anti-Money Laundering compliance and why businesses need effective AML processes.",
    category: "AML Compliance",
    date: "December 10, 2026",
    readTime: "6 min read",
    author: "AML SoftServe Team",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    featured: true,
    sections: [
      {
        heading: "What is AML Compliance?",
        paragraphs: [
          "Anti-Money Laundering (AML) compliance refers to the policies, procedures and controls businesses use to identify and prevent money laundering and other financial crimes.",
          "An effective AML framework helps organisations understand customer risks, monitor suspicious activities and maintain appropriate records."
        ]
      },
      {
        heading: "Why is AML Compliance Important?",
        paragraphs: [
          "AML compliance helps protect businesses from financial crime, regulatory penalties and reputational damage.",
          "A structured compliance approach also supports transparency, accountability and customer trust."
        ]
      },
      {
        heading: "Building an Effective AML Framework",
        paragraphs: [
          "Businesses should establish risk-based procedures, conduct customer due diligence, monitor transactions and regularly review their AML controls.",
          "Ongoing staff training and accurate record keeping are also important parts of an effective compliance program."
        ]
      }
    ]
  },
  {
    id: 2,
    slug: "customer-due-diligence-explained",
    title: "Customer Due Diligence Explained: What Businesses Need to Know",
    excerpt:
      "Learn how Customer Due Diligence helps businesses verify customers and understand potential financial crime risks.",
    category: "Customer Due Diligence",
    date: "December 8, 2026",
    readTime: "5 min read",
    author: "AML SoftServe Team",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
    featured: false,
    sections: [
      {
        heading: "What is Customer Due Diligence?",
        paragraphs: [
          "Customer Due Diligence (CDD) is the process of identifying customers and assessing the risks associated with a business relationship.",
          "It helps organisations understand who their customers are and whether additional verification or monitoring may be required."
        ]
      },
      {
        heading: "Key Elements of CDD",
        paragraphs: [
          "CDD commonly includes identity verification, understanding the purpose of a business relationship and assessing customer risk.",
          "The level of due diligence should be appropriate to the customer's risk profile and applicable regulatory requirements."
        ]
      }
    ]
  },
  {
    id: 3,
    slug: "risk-based-approach-to-aml",
    title: "The Risk-Based Approach to AML: A Practical Overview",
    excerpt:
      "Understand how a risk-based approach helps organisations identify, assess and manage money laundering risks.",
    category: "Risk Management",
    date: "December 5, 2026",
    readTime: "7 min read",
    author: "AML SoftServe Team",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    featured: false,
    sections: [
      {
        heading: "Understanding the Risk-Based Approach",
        paragraphs: [
          "A risk-based approach allows businesses to identify and manage financial crime risks according to their likelihood and potential impact.",
          "It helps organisations focus their resources on areas that require greater attention."
        ]
      },
      {
        heading: "How Businesses Can Apply It",
        paragraphs: [
          "Businesses can assess customer profiles, products, services, delivery channels and geographical exposure.",
          "Risk assessments should be reviewed regularly and updated when business activities or circumstances change."
        ]
      }
    ]
  },
  {
    id: 4,
    slug: "importance-of-transaction-monitoring",
    title: "Why Transaction Monitoring Matters in AML Compliance",
    excerpt:
      "Explore how transaction monitoring supports the identification of unusual activity and potential financial crime.",
    category: "Transaction Monitoring",
    date: "December 2, 2026",
    readTime: "5 min read",
    author: "AML SoftServe Team",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    featured: false,
    sections: [
      {
        heading: "What is Transaction Monitoring?",
        paragraphs: [
          "Transaction monitoring involves reviewing customer transactions to identify activity that may require further investigation.",
          "Businesses use monitoring processes to identify unusual patterns and potential indicators of financial crime."
        ]
      },
      {
        heading: "Benefits of Effective Monitoring",
        paragraphs: [
          "Effective monitoring can help businesses identify unusual activity, investigate potential risks and meet applicable reporting obligations.",
          "Monitoring procedures should be appropriate to the organisation's risk profile and regulatory requirements."
        ]
      }
    ]
  }
];
