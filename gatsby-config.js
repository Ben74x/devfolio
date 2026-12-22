module.exports = {
  siteMetadata: {
    // Site URL for when it goes live
    siteUrl: `https://bdwumah.dev/`,
    // Your Name
    name: 'Benjamin Dwumah',
    // Main Site Title
    title: `Benjamin Dwumah | Software Engineer`,
    // Description that goes under your name in main bio
    description: `Senior Software Engineer | Algorithmic Trading & Market Making`,
    // Optional: Github account URL
    github: `https://github.com/Ben74x`,
    // Optional: LinkedIn account URL
    linkedin: `https://www.linkedin.com/in/benjamin-dwumah74`,
    // Content of the About Me section
    about: `I'm a Software Engineer specialising in high-performance, low-latency systems for algorithmic trading and market making. My work focuses on building scalable trading infrastructure, real-time pricing systems and reliable execution platforms. With a strong background in distributed systems, event-driven architectures and real-time data processing, I'm passionate about solving complex engineering problems where performance, precision and reliability are critical. My interests span quantitative trading, artificial intelligence, financial technology and high-performance computing. I share personal projects and technical insights on GitHub and my blog, where I explore software engineering, emerging technologies and trading systems. Feel free to connect with me on LinkedIn.`,
    // Optional: List your projects, they must have `name` and `description`. `link` is optional.
    projects: [
      {
        name: 'Canteen Bot Service',
        description:
          'A serverless website that uses image recognition and a chatbot to offer beverage services — built with Amazon Lex, Rekognition, Lambda, CloudFormation, S3, and CloudFront.',
        link: 'https://bdwumah.dev/blog/Image%20Recognition%20and%20Chatbot%20Website%20Using%20AWS/',
      },
      {
        name: 'Santander Bike Shares Prediction',
        description:
          'Machine learning models to predict daily Santander bike hire demand in London using historical data analysis and predictive modelling techniques.',
        link: '',
      },
      {
        name: 'Image Captioning App',
        description:
          'An image caption generator built using deep learning to describe images.',
        link: 'https://github.com/Ben74x/Image-Captioning-on-MSCoco-Dataset',
      },
      {
        name: 'Dockerised E-Marketplace System',
        description:
          'A microservice-based e-commerce system, seamlessly dockerised for streamlined deployment and scalability.',
        link: 'https://bdwumah.dev/blog/Containerising%20Microservice%20Project%20-%20EMART%20App/',
      },
    ],
    // Optional: List your experience, they must have `name` and `description`. `link` is optional.
    experience: [
      {
        name: 'TXODDS UK Limited',
        description: 'Senior Software Engineer | Head of Data Acquisition, July 2026 - November 2026',
        link: '',
      },
      {
        name: 'TXODDS UK Limited',
        description: 'Mid Level Software Engineer, June 2024 - July 2026',
        link: '',
      },
      {
        name: 'TXODDS UK Limited',
        description: 'Software Engineer, March 2023 - May 2024',
        link: '',
      },
      {
        name: 'Npontu Technologies',
        description: 'Cloud Service Engineer, September 2020 - August 2021',
        link: '',
      },
      {
        name: 'theSOFTtribe Ltd',
        description: 'Web Developer Intern, June 2017 - August 2017',
        link: '',
      },
    ],
    // Optional: List your skills, they must have `name` and `description`.
    skills: [
      {
        name: 'Languages',
        description:
          'Python, Scala, Java',
      },
      {
        name: 'Distributed Systems & Infrastructure',
        description:
          'gRPC, Kafka, REST APIs, FastAPI, Concurrent & asynchronous programming, Real-time streaming systems, Data ingestion pipelines',
      },
      {
        name: 'Cloud & DevOps',
        description:
          'AWS, Docker, Kubernetes, Terraform, Jenkins (CI/CD), ELK Stack, Grafana, Git',
      },
      {
        name: 'Databases',
        description:
          'PostgreSQL, AWS Aurora, MySQL, MongoDB, Redis',
      },
    ],
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/blog`,
        name: `blog`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 590,
              wrapperStyle: `margin: 0 0 30px;`,
            },
          },
          {
            resolve: `gatsby-remark-responsive-iframe`,
            options: {
              wrapperStyle: `margin-bottom: 1.0725rem`,
            },
          },
          `gatsby-remark-prismjs`,
          `gatsby-remark-copy-linked-files`,
          `gatsby-remark-smartypants`,
        ],
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    `gatsby-plugin-postcss`,
    `gatsby-plugin-feed`,
    {
      resolve: `gatsby-plugin-google-analytics`,
      options: {
        trackingId: `ADD YOUR TRACKING ID HERE`, // Optional Google Analytics
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `devfolio`,
        short_name: `devfolio`,
        start_url: `/`,
        background_color: `#663399`,
        theme_color: `#663399`, // This color appears on mobile
        display: `minimal-ui`,
        icon: `src/images/icon.png`,
      },
    },
  ],
};
