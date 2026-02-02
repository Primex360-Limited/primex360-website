import { Code, Layout, Server, Briefcase, Bot, PenTool } from "lucide-react";

export const servicesData = [
  {
    slug: "ai-automation",
    title: "AI & Automation",
    shortDescription: "Intelligent algorithms and workflow automation.",
    description: "We help businesses optimize operations and gain data-driven insights through intelligent algorithms and workflow automation.",
    icon: Bot,
    details: {
        overview: "Leverage the power of Artificial Intelligence to automate complex processes and derive actionable insights from your data. We build smart systems that learn and adapt to your business needs.",
        features: ["Machine Learning Models", "Process Automation", "Predictive Analytics", "Natural Language Processing"],
        benefits: ["Reduced Manual Labor", "Smarter Decision Making", "Operational Efficiency"]
    }
  },
  {
    slug: "product-design",
    title: "Product Design",
    shortDescription: "User-centric UI/UX design that bridges business goals with user needs.",
    description: "We create intuitive interfaces that reduce churn and increase user engagement through user-centric UI/UX design.",
    icon: PenTool,
    details: {
        overview: "Great products start with great design. We focus on creating user experiences that are not only visually appealing but also highly functional and aligned with your business goals.",
        features: ["UI/UX Design", "Prototyping", "User Research", "Design Systems"],
        benefits: ["Improved User Retention", "Higher Conversion Rates", "Consistent Brand Identity"]
    }
  },
  {
    slug: "digital-product-development",
    title: "Digital Product Development",
    shortDescription: "We build customer-facing platforms, dashboards, and scalable applications.",
    description: "We build customer-facing platforms, dashboards, and scalable applications that drive user engagement and business growth.",
    icon: Layout,
    details: {
      overview: "Our Digital Product Development service focuses on creating intuitive, high-impact digital experiences. From initial concept to final deployment, we build products that solve real user problems while achieving your business objectives.",
      features: [
        "User-Centric Design",
        "Scalable Architecture",
        "Cross-Platform Compatibility",
        "Real-time Analytics Dashboards"
      ],
      benefits: [
        "Accelerated Time-to-Market",
        "Enhanced User Retention",
        "Data-Driven Decision Making"
      ]
    }
  },
  {
    slug: "platform-infrastructure-engineering",
    title: "Platform & Infrastructure Engineering",
    shortDescription: "We design the backend foundations that power growth and performance.",
    description: "We design the backend foundations that power growth and performance, ensuring your systems are robust, scalable, and secure.",
    icon: Server,
    details: {
      overview: "We engineer the invisible backbone of your digital presence. Our infrastructure solutions are designed to handle high loads, ensure maximum uptime, and scale seamlessly with your business growth.",
      features: [
        "Cloud-Native Architecture",
        "Microservices Implementation",
        "Automated CI/CD Pipelines",
        "High-Availability Setup"
      ],
      benefits: [
        "99.99% Uptime Reliability",
        "Reduced Operational Costs",
        "Seamless Scalability"
      ]
    }
  },
  {
    slug: "product-technical-advisory",
    title: "Product & Technical Advisory",
    shortDescription: "We support teams with strategy, architecture planning, and execution guidance.",
    description: "We support teams with strategy, architecture planning, and execution guidance to navigate complex technical landscapes.",
    icon: Briefcase,
    details: {
      overview: "Navigating the technical landscape can be challenging. Our advisory services provide the strategic guidance and technical expertise needed to make informed decisions and execute your vision effectively.",
      features: [
        "Technology Roadmap Planning",
        "Architecture Audits",
        "Team Structure & Hiring Support",
        "Vendor Selection & Management"
      ],
      benefits: [
        "Reduced Technical Debt",
        "Strategic Alignment with Business Goals",
        "Optimized Resource Allocation"
      ]
    }
  },
  {
    slug: "web-mobile-development",
    title: "Web & Mobile Development",
    shortDescription: "High-performance applications for every device and platform.",
    description: "High-performance applications for every device and platform, ensuring a seamless experience for your users wherever they are.",
    icon: Code,
    details: {
      overview: "In a mobile-first world, your applications need to perform flawlessly across all devices. We build responsive web and native mobile apps that deliver exceptional performance and user experience.",
      features: [
        "Progressive Web Apps (PWA)",
        "Native iOS & Android Apps",
        "Cross-Platform Development (React Native/Flutter)",
        "Responsive Web Design"
      ],
      benefits: [
        "Wider Audience Reach",
        "Consistent Brand Experience",
        "High Performance & Speed"
      ]
    }
  }
];
