import AIPoweredTaskManagerImage from '../assets/projects/ai-assistant-chatbot.webp'
import BlockchainVotingSystemImage from '../assets/projects/blockchain-voting-system.jpg'
import IoTSmartHomeHubImage from '../assets/projects/project-3.jpeg'
import IntelligentHouseImage from "../assets/projects/iot-smart-home.jpg"
import EnterpriseSecurityImage from "../assets/projects/Cyber Security.jpg"
import ECommerceImage from "../assets/projects/E-commerce.jpg"
import MicroservicesImage from "../assets/projects/microservices.jpg"

export const projectsData = [
    { 
      id: 1, 
      title: 'AI-Powered Task Manager', 
      description: 'A smart task management application that uses AI to prioritize and suggest optimal task completion strategies.',
      category: 'Apps', 
      status: "In-Progress",
      tags: ['AI/ML', 'React', 'Node.js', 'MongoDB'],
      imageUrl: AIPoweredTaskManagerImage,
      githubUrl: 'https://github.com/username/ai-task-manager',
      liveUrl: 'https://ai-task-manager-demo.netlify.app',
      private: false,
      featured: true,
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'TensorFlow.js'],
      content: `

  # Description
  
  A framework and methodology for migrating monolithic applications to a microservices architecture.
  
  ### Challenges
  
  Organizations with legacy monolithic applications face challenges in scaling, maintaining, and evolving their software.
  
  Challenges addressed:
  - Identifying service boundaries
  - Managing data consistency across services
  - Ensuring minimal disruption during migration
  
  ### Solutions
  
  Developed a systematic approach to decomposing monoliths into microservices with supporting tools and patterns.
  
  Solutions implemented:
  - Service identification methodology
  - Data migration and synchronization tools
  - Strangler pattern implementation framework
  
  ### Results
  
  The framework has been successfully applied to several enterprise applications, enabling greater agility and scalability.
  
  Results achieved:
  - 70% improvement in deployment frequency
  - Significant reduction in system coupling
  - Enhanced team autonomy and productivity

`,
    },
    { 
      id: 2, 
      title: 'Blockchain Voting System', 
      description: 'A secure and transparent voting system built on blockchain technology for organizational decision-making.', 
      category: 'Business', 
      status: "Completed",
      tags: ['Blockchain', 'Ethereum', 'Smart Contracts', 'Web3'],
      imageUrl: BlockchainVotingSystemImage,
      githubUrl: 'https://github.com/username/blockchain-voting',
      liveUrl: 'https://blockchain-voting-demo.netlify.app',
      private: false,
      featured: true,
      technologies: ['Solidity', 'Ethereum', 'Web3.js', 'React', 'MetaMask'],
      content: `

# Description
  
  A framework and methodology for migrating monolithic applications to a microservices architecture.
  
  ### Challenges
  
  Organizations with legacy monolithic applications face challenges in scaling, maintaining, and evolving their software.
  
  Challenges addressed:
  - Identifying service boundaries
  - Managing data consistency across services
  - Ensuring minimal disruption during migration
  
  ### Solutions
  
  Developed a systematic approach to decomposing monoliths into microservices with supporting tools and patterns.
  
  Solutions implemented:
  - Service identification methodology
  - Data migration and synchronization tools
  - Strangler pattern implementation framework
  
  ### Results
  
  The framework has been successfully applied to several enterprise applications, enabling greater agility and scalability.
  
  Results achieved:
  - 70% improvement in deployment frequency
  - Significant reduction in system coupling
  - Enhanced team autonomy and productivity

`,
    },
    { 
      id: 3, 
      title: 'IoT Smart Home Hub', 
      description: 'A centralized hub for managing and automating various smart home devices using IoT technology.',
      category: 'Infrastructure', 
      status: "In-Progress",
      tags: ['IoT', 'Raspberry Pi', 'Python', 'MQTT'],
      imageUrl: IoTSmartHomeHubImage,
      githubUrl: 'https://github.com/username/iot-smart-home',
      liveUrl: null,
      private: true,
      featured: true,
      technologies: ['Python', 'Raspberry Pi', 'MQTT', 'Node-RED', 'React'],
      content: `

# Description
  
  A framework and methodology for migrating monolithic applications to a microservices architecture.
  
  ### Challenges
  
  Organizations with legacy monolithic applications face challenges in scaling, maintaining, and evolving their software.
  
  Challenges addressed:
  - Identifying service boundaries
  - Managing data consistency across services
  - Ensuring minimal disruption during migration
  
  ### Solutions
  
  Developed a systematic approach to decomposing monoliths into microservices with supporting tools and patterns.
  
  Solutions implemented:
  - Service identification methodology
  - Data migration and synchronization tools
  - Strangler pattern implementation framework
  
  ### Results
  
  The framework has been successfully applied to several enterprise applications, enabling greater agility and scalability.
  
  Results achieved:
  - 70% improvement in deployment frequency
  - Significant reduction in system coupling
  - Enhanced team autonomy and productivity

`,
    },
    { 
      id: 4, 
      title: 'Intelligent House', 
      description: 'A comprehensive smart home solution with advanced automation, security features, and energy management.',
      category: 'Infrastructure', 
      status: "Planning",
      tags: ['IoT', 'AI', 'Energy Management', 'Security'],
      imageUrl: IntelligentHouseImage,
      githubUrl: null,
      liveUrl: null,
      private: true,
      featured: false,
      technologies: ['Python', 'TensorFlow', 'AWS IoT', 'React Native', 'MongoDB'],
      content: `
  
  # Description
  
  A framework and methodology for migrating monolithic applications to a microservices architecture.
  
  ### Challenges
  
  Organizations with legacy monolithic applications face challenges in scaling, maintaining, and evolving their software.
  
  Challenges addressed:
  - Identifying service boundaries
  - Managing data consistency across services
  - Ensuring minimal disruption during migration
  
  ### Solutions
  
  Developed a systematic approach to decomposing monoliths into microservices with supporting tools and patterns.
  
  Solutions implemented:
  - Service identification methodology
  - Data migration and synchronization tools
  - Strangler pattern implementation framework
  
  ### Results
  
  The framework has been successfully applied to several enterprise applications, enabling greater agility and scalability.
  
  Results achieved:
  - 70% improvement in deployment frequency
  - Significant reduction in system coupling
  - Enhanced team autonomy and productivity
  
  `,
  },
  { 
    id: 5, 
    title: 'Enterprise Network Security Suite', 
    description: 'A comprehensive security solution for enterprise networks with threat detection, monitoring, and automated response.',
    category: 'Infrastructure', 
    status: "Completed",
    tags: ['Network Security', 'Threat Detection', 'Monitoring'],
    imageUrl: EnterpriseSecurityImage,
    githubUrl: null,
    liveUrl: null,
    private: true,
    featured: false,
    technologies: ['Python', 'Elasticsearch', 'Kibana', 'SNORT', 'Cisco'],
    content: `
  
  # Description
  
  A comprehensive security solution for enterprise networks with threat detection, monitoring, and automated response.
  
  ### Challenges
  
  Enterprise networks face increasingly sophisticated threats while needing to maintain operational efficiency and compliance with regulations.
  
  Challenges encountered:
  - Balancing security with performance
  - Real-time threat detection at scale
  - Integration with existing infrastructure
  
  ### Solutions
  
  Developed a modular security framework that combines signature-based detection with machine learning anomaly detection.
  
  Solutions implemented:
  - Distributed monitoring architecture
  - Automated threat response workflows
  - Comprehensive logging and auditing
  
  ### Results
  
  The solution has been deployed in multiple enterprise environments, significantly reducing security incidents and response time.
  
  Results achieved:
  - 85% reduction in false positives
  - 60% faster incident response time
  - Comprehensive compliance reporting
  
  `,
  },
  { 
    id: 6, 
    title: 'E-Commerce Analytics Platform', 
    description: 'A data analytics platform for e-commerce businesses to optimize sales, inventory, and marketing strategies.',
    category: 'Business', 
    status: "Completed",
    tags: ['Analytics', 'E-Commerce', 'Dashboard', 'BI'],
    imageUrl: ECommerceImage,
    githubUrl: 'https://github.com/username/ecommerce-analytics',
    liveUrl: 'https://ecommerce-analytics-demo.netlify.app',
    private: false,
    featured: false,
    technologies: ['React', 'D3.js', 'Node.js', 'PostgreSQL', 'Redis'],
    content: `
  
  # Description
  
  A data analytics platform for e-commerce businesses to optimize sales, inventory, and marketing strategies.
  
  ### Challenges
  
  E-commerce businesses generate vast amounts of data but often struggle to extract actionable insights to drive business decisions.
  
  Challenges addressed:
  - Consolidating data from multiple sources
  - Creating intuitive visualizations for non-technical users
  - Generating predictive insights for inventory management
  
  ### Solutions
  
  Built a comprehensive analytics platform with real-time dashboards, automated reporting, and predictive analytics.
  
  Solutions implemented:
  - ETL pipelines for data integration
  - Interactive dashboards with drill-down capabilities
  - Machine learning models for sales forecasting
  
  ### Results
  
  The platform has helped multiple e-commerce businesses optimize their operations and increase profitability.
  
  Results achieved:
  - 25% reduction in inventory costs
  - 15% increase in marketing ROI
  - Improved decision-making through data-driven insights
  
  `,
  },
  { 
    id: 7, 
    title: 'Microservices Migration Framework', 
    description: 'A framework and methodology for migrating monolithic applications to a microservices architecture.',
    category: 'Development', 
    status: "In-Progress",
    tags: ['Microservices', 'DevOps', 'Cloud', 'Architecture'],
    imageUrl: MicroservicesImage,
    githubUrl: 'https://github.com/username/microservices-migration',
    liveUrl: null,
    private: false,
    featured: false,
    technologies: ['Docker', 'Kubernetes', 'Node.js', 'Go', 'CI/CD'],
    content: `
  
  # Description
  
  A framework and methodology for migrating monolithic applications to a microservices architecture.
  
  ### Challenges
  
  Organizations with legacy monolithic applications face challenges in scaling, maintaining, and evolving their software.
  
  Challenges addressed:
  - Identifying service boundaries
  - Managing data consistency across services
  - Ensuring minimal disruption during migration
  
  ### Solutions
  
  Developed a systematic approach to decomposing monoliths into microservices with supporting tools and patterns.
  
  Solutions implemented:
  - Service identification methodology
  - Data migration and synchronization tools
  - Strangler pattern implementation framework
  
  ### Results
  
  The framework has been successfully applied to several enterprise applications, enabling greater agility and scalability.
  
  Results achieved:
  - 70% improvement in deployment frequency
  - Significant reduction in system coupling
  - Enhanced team autonomy and productivity
  
  `,
  },
];