// All work appears on the publications page. The area selects related work.
// Each featured key also serves as the media key for its homepage and list images.
const PAPERS = [
  {
    title:
      "Research on Intelligent Monitoring of Offshore Structure Damage Through the Integration of Multimodal Sensing and Edge Computing",
    authors: "Keqi Yang, Kefan Yang, Shengqing Zeng, Yi Zhang, Dapeng Zhang*",
    venue: "Engineering Proceedings, 12th Int. Electronic Conference on Sensors and Applications",
    date: "Nov 2025",
    doi: "10.3390/ECSA-12-26605",
    media: "sensors",
    note: "Scopus-indexed conference",
  },
  {
    title:
      "From Multi-Field Coupling Behaviors to Self-Powered Monitoring: Triboelectric Nanogenerator Arrays for Deep-Sea Large-Scale Cages",
    authors: "Kefan Yang, Shengqing Zeng, Keqi Yang, Dapeng Zhang*, Yi Zhang",
    venue: "J. Marine Science and Engineering 13(11), 2042",
    date: "Oct 2025",
    doi: "10.3390/jmse13112042",
    media: "cages",
    area: "numerical",
  },
  {
    title:
      "Research on Improving the Efficiency of Aquaculture Using Self-Powered Triboelectric Nanogenerators and Microfluidic Technology",
    authors: "Kefan Yang, Yi Zhang, Keqi Yang, Shengqing Zeng, Dapeng Zhang*",
    venue: "5th International Online Conference on Nanomaterials (poster)",
    date: "Sep 2025",
    doi: "",
    media: "aquaculture",
    note: "poster presentation",
  },
  {
    title:
      "Challenges in Tidal Energy Commercialization and Technological Advancements for Sustainable Solutions",
    authors: "Dapeng Zhang, Keqi Yang, Huiling Zhang, Kefan Yang, Shengqing Zeng, Kaixi Si, Yi Zhang",
    venue: "iScience 28, 112348",
    date: "May 2025",
    doi: "10.1016/j.isci.2025.112348",
    media: "tidal",
    note: "19 citations",
  },
  {
    title:
      "Optimizing Deployment Processes and Control Strategies for Marine Submerged Buoy System: A Computational Approach",
    authors: "Yi Zhang, Bowen Zhao, Dapeng Zhang*, Yining Zhang, Zhengjie Liang, Yifan Xie, Keqiang Zhu",
    venue: "Ocean Engineering 329, 121158",
    date: "Apr 2025",
    doi: "10.1016/j.oceaneng.2025.121158",
    featured: "buoy",
    area: "numerical",
  },
  {
    title: "Dynamic Configuration Simulation of Multi-branches Towed Array System",
    authors: "Yi Zhang, Dapeng Zhang*, Yifan Xie, Yining Zhang, Zhengjie Liang, Keqiang Zhu, Shutian Zhang",
    venue: "Marine Structures 103, 103819",
    date: "Apr 2025",
    doi: "10.1016/j.marstruc.2025.103819",
    featured: "tow",
    area: "numerical",
  },
  {
    title:
      "Study on Dynamic Characteristics and Fracture Failure of Rigid Truss Trawl System During Towing Process",
    authors: "Dapeng Zhang, Bowen Zhao*, Yi Zhang, Keqiang Zhu, Jin Yan",
    venue: "J. Marine Science and Engineering 13(3), 586",
    date: "Mar 2025",
    doi: "10.3390/jmse13030586",
    media: "trawl",
    area: "numerical",
  },
  {
    title: "Advances in Dynamic Positioning Offshore Platform-Riser Rigid-Flexible Multi-Body Systems",
    authors: "Dapeng Zhang, Yong Bai*, Yi Zhang, Jin Yan, Yining Zhang, Zongduo Wu",
    venue: "Chinese Journal of Applied Mechanics 42(2)",
    date: "2025",
    doi: "10.11776/j.issn.1000-4939.2025.02.001",
    media: "riser",
    collaboration: "bai_credit",
    note: "In Chinese",
    area: "numerical",
  },
  {
    title: "Exploring Subsea Dynamics: A Comprehensive Review of Underwater Pipelines and Cables",
    authors: "Dapeng Zhang (Supervisor), Yi Zhang, Bowen Zhao*, Yunsheng Ma, Kaixi Si",
    venue: "Physics of Fluids 36, 101304",
    date: "Oct 2024",
    doi: "10.1063/5.0231898",
    media: "pipes",
    note: "47 citations · supervisor listed first; author is first student author",
    area: "numerical",
  },
  {
    title:
      "A Comprehensive Review of an Underwater Towing Cable Array: Dynamic Characteristics During the Outspread Process",
    authors: "Dapeng Zhang, Yangyang Luo*, Yi Zhang, Yunsheng Ma, Keqiang Zhu, Shengqin Zeng",
    venue: "J. Marine Science and Engineering 12(10), 1880",
    date: "Oct 2024",
    doi: "10.3390/jmse12101880",
    media: "array",
    area: "numerical",
  },
  {
    title:
      "Marine Equipment Siting Using Machine-Learning-Based Ocean Remote Sensing Data: Current Status and Future Prospects",
    authors: "Dapeng Zhang, Yunsheng Ma, Huilin Zhang*, Yi Zhang",
    venue: "Sustainability 16(20), 8889",
    date: "Oct 2024",
    doi: "10.3390/su16208889",
    media: "siting",
  },
  {
    title: "Numerical Simulation of Hydrodynamics of Ocean-Observation-Used Remotely Operated Vehicle",
    authors: "Dapeng Zhang, Bowen Zhao*, Yi Zhang, Nan Zhou",
    venue: "Frontiers in Marine Science 11, 1357144",
    date: "Apr 2024",
    doi: "10.3389/fmars.2024.1357144",
    media: "rov",
    area: "numerical",
  },
  {
    title:
      "A Review of Artificial Intelligence-Based Optimization Applications in Traditional Active Maritime Collision Avoidance",
    authors: "Yi Zhang, Dapeng Zhang*, Haoyu Jiang",
    venue: "Sustainability 15(18), 13384",
    date: "Sep 2023",
    doi: "10.3390/su151813384",
    media: "navigation",
    note: "28 citations",
  },
  {
    title:
      "Review of Challenges and Opportunities in Turbulence Modeling: A Comparative Analysis of Data-Driven Machine Learning Approaches",
    authors: "Yi Zhang, Dapeng Zhang*, Haoyu Jiang",
    venue: "J. Marine Science and Engineering 11(7), 1440",
    date: "Jul 2023",
    doi: "10.3390/jmse11071440",
    note: "96 citations",
    featured: "flow",
    area: "ai-cfd",
  },
  {
    title:
      "A Review of Offshore Wind and Wave Installations in Some Areas with an Eye towards Generating Economic Benefits and Offering Commercial Inspiration",
    authors: "Yi Zhang, Dapeng Zhang*, Haoyu Jiang",
    venue: "Sustainability 15(10), 8429",
    date: "May 2023",
    doi: "10.3390/su15108429",
    media: "wind",
    note: "22 citations",
  },
  {
    title:
      "Influence of Different Static Equilibrium Calculation Methods on the Dynamic Response of Marine Cables during the Releasing Process: Review and a Case Study",
    authors: "Dapeng Zhang, Bowen Zhao*, Jiyuan Sun, Yi Zhang, Keqiang Zhu, Haoyu Jiang",
    venue: "J. Marine Science and Engineering 11(4), 764",
    date: "Mar 2023",
    doi: "10.3390/jmse11040764",
    media: "release",
    area: "numerical",
  },
];
