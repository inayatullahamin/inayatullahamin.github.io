// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Following are my ongoing and completed research projects",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-talks-amp-conferences",
          title: "Talks &amp; Conferences",
          description: "Keynotes, invited talks, panels and conference presentations.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "nav-blogs",
          title: "Blogs",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Below are the courses I have taught. Click each course to expand and view syllabus, slides, student projects, and other resources.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-news",
          title: "News",
          description: "Recent milestones, appointments, publications and engagements.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "post-pakistan-39-s-tomato-price-surge",
        
          title: 'Pakistan&#39;s Tomato Price Surge <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "Opinion article on food prices, published in Pakistan Today (12 August 2026).",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.pakistantoday.com.pk/2026/08/12/pakistans-tomato-price-surge", "_blank");
          
        },
      },{id: "post-time-to-insure-pakistan-39-s-farmers-against-climate-shocks",
        
          title: 'Time to Insure Pakistan&#39;s Farmers Against Climate Shocks <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "Opinion article on climate insurance for farmers, published in The Friday Times (3 June 2026).",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.thefridaytimes.com/03-Jun-2026/time-insure-pakistan-s-farmers-climate-shocks", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-joined-the-pakistan-institute-of-development-economics-pide-as-chief-of-research-and-director-of-the-centre-for-agriculture-climate-change-and-rural-economy-caccre",
          title: 'Joined the Pakistan Institute of Development Economics (PIDE) as Chief of Research and...',
          description: "",
          section: "News",},{id: "news-new-op-ed-in-the-friday-times-time-to-insure-pakistan-s-farmers-against-climate-shocks",
          title: 'New op-ed in The Friday Times: Time to Insure Pakistan’s Farmers Against Climate...',
          description: "",
          section: "News",},{id: "news-presented-at-the-global-young-academy-s-international-conference-of-young-scientists-machine-intelligence-for-society-and-for-all-sciences-constructor-university-bremen-germany-june-28-july-3",
          title: 'Presented at the Global Young Academy’s International Conference of Young Scientists, Machine Intelligence...',
          description: "",
          section: "News",},{id: "news-new-op-ed-in-pakistan-today-pakistan-s-tomato-price-surge",
          title: 'New op-ed in Pakistan Today: Pakistan’s Tomato Price Surge.',
          description: "",
          section: "News",},{id: "news-panellist-in-the-high-level-session-from-scarcity-to-security-pathways-for-water-smart-global-food-systems-at-the-iwmi-annual-conference-commitments-to-action-advancing-water-security-and-achieving-climate-resilient-food-systems-in-pakistan-islamabad-november-2-6",
          title: 'Panellist in the high-level session From Scarcity to Security: Pathways for Water-Smart Global...',
          description: "",
          section: "News",},{id: "news-keynote-at-the-global-young-academy-and-pakistan-young-academy-event-for-world-science-day-for-peace-and-development-no-resilience-without-nutrition-why-science-diplomacy-must-put-food-equity-at-the-heart-of-climate-action",
          title: 'Keynote at the Global Young Academy and Pakistan Young Academy event for World...',
          description: "",
          section: "News",},{id: "news-keynote-at-rawalpindi-medical-university-no-cure-without-nutrition-health-communication-food-rights-and-the-doctor-s-role-in-a-climate-stressed-pakistan",
          title: 'Keynote at Rawalpindi Medical University: No Cure Without Nutrition: Health Communication, Food Rights...',
          description: "",
          section: "News",},{id: "news-became-a-member-of-the-science-diplomacy-hub",
          title: 'Became a member of the Science Diplomacy Hub.',
          description: "",
          section: "News",},{id: "news-new-pide-policy-viewpoint-with-nasir-iqbal-intersecting-climate-and-energy-shocks-pakistan-s-wheat-sector-under-pressure-lessons-for-rabi-2026-27",
          title: 'New PIDE Policy Viewpoint (with Nasir Iqbal): Intersecting Climate and Energy Shocks: Pakistan’s...',
          description: "",
          section: "News",},{id: "news-new-paper-published-in-digital-amp-amp-ai-economic-review-previously-known-as-transnational-corporations-review-q2-if-2-1-elsevier-gender-disparities-in-digital-financial-inclusion-and-utility-bill-payment-in-emerging-economies-evidence-from-pakistan-bangladesh-and-nigeria-2011-2024-with-mahnoor-najeeb-mahnoor-khokhar-and-m-zunair-aamir",
          title: 'New paper published in Digital &amp;amp;amp; AI Economic Review (previously known as Transnational...',
          description: "",
          section: "News",},{id: "news-selected-as-a-member-of-the-cusp-consolidating-european-science-diplomacy-eu-funded-thematic-working-group-wg09-impact-assessment-of-science-diplomacy-actions-chosen-from-a-large-international-pool-of-applicants-working-group-activities-begin-in-january-2027",
          title: 'Selected as a member of the CUSP (Consolidating European Science Diplomacy, EU-funded) thematic...',
          description: "",
          section: "News",},{id: "projects-digitization-and-governance",
          title: 'Digitization and Governance',
          description: "Impact Evaluation of the Land Record Management Information System in the Punjab Province, Pakistan",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-bridging-hope",
          title: 'Bridging Hope',
          description: "Exploring Pathways to Empower Afghan Refugee Children Through Education in Pakistan",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-understanding-vulnerabilities-of-working-middle-class-in-times-of-crises",
          title: 'Understanding Vulnerabilities of Working Middle Class in Times of Crises',
          description: "A study on the fragility of Pakistan&#39;s working middle class during COVID-19 and beyond",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-green-intervention-in-pakistan",
          title: 'Green Intervention in Pakistan',
          description: "Impact Evaluation of Billion Tree Tsunami Afforestation Project in the Province Khyber Pakhtunkhwa, Pakistan",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-strengthening-social-protection-in-khyber-pakhtunkhwa-pakistan",
          title: 'Strengthening Social Protection in Khyber Pakhtunkhwa, Pakistan',
          description: "Developing Monitoring &amp; Evaluation Framework for Social Protection Programs in Khyber Pakhtunkhwa, Pakistan",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-post-flood-assessment-of-children-with-disabilities-in-pakistan",
          title: 'Post-flood Assessment of Children with Disabilities in Pakistan',
          description: "Implemented by Oxford Policy Management (OPM) to study the impact of floods on children with disabilities across affected districts in Pakistan",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-labor-market-integration-survey-in-pakistan",
          title: 'Labor Market Integration Survey in Pakistan',
          description: "A comprehensive labor market integration survey conducted in Punjab and Islamabad Capital Territory under the International Organization for Migration (IOM)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-ai-as-a-global-public-good-tackling-inequalities-in-academic-and-scientific-progress",
          title: 'AI as a Global Public Good- Tackling Inequalities in Academic and Scientific Progress...',
          description: "Examining global inequalities in access to advanced AI tools and their implications for academic and scientific progress, with a focus on low- and middle-income countries.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%69%6E%61%79%61%74@%73%33%68.%6E%75%73%74.%65%64%75.%70%6B", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/inayatullahamin", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/InayatUllahAmin", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=jLse2M0AAAAJ&hl", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
