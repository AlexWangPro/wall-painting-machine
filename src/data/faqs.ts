export interface FAQItem {
  question: string;
  answer: string | string[];
}

export interface FAQCategory {
  title: string;
  items: FAQItem[];
}

export const faqData: FAQCategory[] = [
  {
    title: "General & Technology",
    items: [
      {
        question: "What is vertical wall printer?",
        answer: "The wall printing machine is a revolutionary technology that allows for the direct printing of designs and images onto walls. It eliminates the need for traditional paint or wallpaper, providing a more efficient and customizable solution for interior decorators and homeowners. This innovative device utilizes advanced software and high-quality ink to create stunning and intricate designs on any wall surface, transforming living spaces into works of art."
      },
      {
        question: "How does the vertical wall printer work?",
        answer: "The vertical wall printer uses a piezoelectric inkjet printhead to spray UV-curable ink onto the wall according to the demand. Subsequently, the UV curing lamp dries the ink, completing the process of curing the ink. This process can be completed in a short time. During the printing process, set the horizontal wheels or tracks to move leftward, and allow the printhead component to move up and down, enabling it to spray large-format images on the wall."
      },
      {
        question: "How could the vertical wall printer print 3D image on the wall?",
        answer: [
          "The wall printer uses UV-curing ink, which theoretically can only print two-dimensional images. However, by incorporating image design, adding frames and shadows, the image appears to have a three-dimensional effect on the wall.",
          "In addition, since UV-curing ink does not dissolve in the material, if the amount of white ink in the same area can be continuously increased, the image in that area will form a raised texture. We can call it a three-dimensional or 2.5D image."
        ]
      },
      {
        question: "What is the size of prints the VPJet wall printer can print?",
        answer: [
          "The standard height of the VPJet series vertical printer is 232cm, capable of printing images up to a height of 196cm. By adding a vertical extension pole, the height can be increased by 100cm, enabling the printing of images up to a height of 296cm.",
          "For printing large format images, particularly those with significant height dimensions, stability of the printer is an important issue. When the printer head exceeds a height of 230cm, the body of the printer may start to shake. As a result, we have reinforced the support pole of the VPJet printer and utilized a single aluminum plate as its base, weighing 23kg. After testing, the VPJet printer shows no shaking when printing images up to a height of 300cm."
        ]
      },
      {
        question: "The vertical wall printer made in China is not reliable?",
        answer: [
          "As a manufacturer of vertical wall printers in China, I feel deeply guilty about this issue. The DXonJet team has been rooted in the vertical printer market for over 10 years and is very familiar with this market. Currently, only one German company and no more than 8 Chinese companies are producing vertical wall printers. I have objections to the claim that Chinese-produced vertical wall printers are unreliable.",
          "My response is that the majority of Chinese-produced vertical wall printers are indeed very unreliable. Their design, manufacturing, debugging, and after-sales service are all extremely unprofessional. Therefore, they can cause a lot of trouble for customers.",
          "The DXonJet team has always focused on the field of wall printers and has gained a good reputation in the market, winning the favor of many distributors."
        ]
      },
      {
        question: "How's the speed of printing?",
        answer: "The VPJet wall printer has the capability to print with varying resolutions and speed, including 4, 6, 8, 12, and 16 passes. Its maximum printing speed can attain up to 3 square meters an hour."
      },
      {
        question: "What are the software?",
        answer: [
          "The VPJet UV wall printer uses two software programs:",
          "- RIP software: MainTop RIP software or FlexiPrint (SAi) RIP software",
          "- Control software: DXonJet GUI software"
        ]
      },
      {
        question: "How's the VPJet wall printer operated?",
        answer: "You have two ways to control the VPJet wall printer. The inbuilt computer with all the software can control the printer to print. The other way is that you can use your tablet, laptop or PC to wirelessly connect to it for remote operation."
      }
    ]
  },
  {
    title: "Inks & Media",
    items: [
      {
        question: "What type of ink does the wall printer use?",
        answer: "The VPJet series printers use UV-curable inks that are imported from the United States under the brand name Nazdar. Through practical use, we have verified that these inks have excellent quality and are also very user-friendly, as they are less prone to nozzle clogging issues. As is commonly said in the inkjet printing field, high-quality inks serve as the best protectants for the printer's nozzles."
      },
      {
        question: "What kind of image can the wall printer use to print?",
        answer: "VPJet wall printer adopts professional RIP software, which is compatible with multiple image formats such as JPEG, PNG, TIFF, PDF, etc. We recommend clients to use high-quality images for printing, with a resolution of usually 200dpi to 300dpi as the most suitable. These high-quality images can be obtained through professional digital cameras or directly created by Photoshop or Illustrator software."
      },
      {
        question: "Can the VPJet wall printer print on the uneven floor and wall?",
        answer: "Yes, the VPJet series printers are capable of printing on uneven walls. To accommodate uneven walls, the printer head is able to extend and retract up to 10 centimeters. By utilizing a horizontal track and intelligent laser sensors, the printer can maintain its level position and correct distance to accommodate uneven surfaces."
      },
      {
        question: "What materials and substrates does the VPJet wall printer can print?",
        answer: "Thanks to the high-quality UV ink we use and the design of our VPJet vertical wall printer with dual UV lamps, it is possible to print on almost any surface material. These include plaster, wallpaper, wood, brick, latex paint, stone, clinker, plastic, metal, glass, and most tiles."
      },
      {
        question: "How many square meters can one set of ink print?",
        answer: "According to our experience, ink can be used for both printing and maintaining printers. A set of ink can roughly print an image of 200 square meters."
      },
      {
        question: "What is the cost to print one square meter?",
        answer: "Based on our practical experience of use, along with the ink consumed during maintenance testing, the average cost of printing one square meter is approximately $2 (USD)."
      },
      {
        question: "Is the printed image durable? Which means waterproof, UV-resistant and scratch-resistant?",
        answer: "According to the ink we have used, we guarantee a minimum lifespan of 10 years on indoor walls. It can be used for at least 3 years outdoors, and if coated with UV coating (varnish/clear coat), it can be extended to 5+ years. Our ink is highly water-resistant, scratch-resistant, and UV-resistant."
      }
    ]
  },
  {
    title: "Machine Details & Maintenance",
    items: [
      {
        question: "What is the package with the printer?",
        answer: [
          "Standard vertical wall printer solution includes:",
          "- 2.32 meters printer height (Printer platform 12.2cm + 110cm + 110cm Y axis vertical track)",
          "- 5 meters belts",
          "- 2× UV Lamps with temperature-controlling system",
          "- 1× Pump and cleaning motor kit",
          "- 1X Epson print head",
          "- 5× Ink tanks (180ml or 260ml depending on model) with low-level alarm system",
          "- Inbuilt 13.3 inches 8G ROM, SSD 256G Touch Screen PC, with DXonJet Control Software and Main Top RIP Software (including ICC Profiles)",
          "- One set of tools for installing and disassembling",
          "- Spare parts: 1× Damper; 4× Cables; 1× Fiber cables set; 2× Ink tanks; 1× Pump motor; 1× Screws set",
          "- Remote training by video call, or 3 days of On-site Training in China (Optional)",
          "- 12 months warranty and technical support"
        ]
      },
      {
        question: "What is the lifetime of a vertical wall printer?",
        answer: [
          "The manufacturing philosophy of DXonJet is: We build machines that print, we are not in the business of manufacturing spare parts.",
          "The VPJet series of vertical printers uses high-quality and reliable components that can be used for long periods of time without the need for replacement parts. Only consumables such as ink, print heads, ink tubes, and ink cartridges need to be replaced regularly."
        ]
      },
      {
        question: "What are the consumables for the vertical wall printer?",
        answer: "The consumables of the vertical inkjet wall printer are ink, print heads, dampers, ink tubes, ink tanks, pump caps, etc."
      },
      {
        question: "How to maintenance the vertical wall printer?",
        answer: [
          "Maintaining a vertical inkjet printer is very simple. It only requires regular maintenance of the print head and UV lamp surface.",
          "It is necessary to regularly wipe off the dust and ink from the surface of the UV lamp to ensure that the UV lamp can emit the maximum power.",
          "The principle of maintaining the print head is to keep the inside of the print head moist. Regularly replacing the old ink inside the print head with fresh ink can keep the print head in the best condition. These maintenance processes can be completed through software and are very simple. The entire process takes less than a minute.",
          "It is incorrect to use washing and moisturizing fluids to regularly maintain the nozzle. Washing fluid can only be used to clean clogged nozzles. Based on our experience, the best nozzle cleaning fluid is high-quality ink."
        ]
      },
      {
        question: "How to setup VPJet vertical wall printer?",
        answer: "The installation and dismantling of the VPJet vertical printer are extremely easy, requiring only a screwdriver to complete."
      },
      {
        question: "How to remove a wall print again?",
        answer: [
          "After painting the wall 2-3 times with standard wall paint, the pattern will be completely covered, and then it can be reprinted.",
          "Use a glass scraper to remove patterns from glass, metal and ceramic tiles.",
          "Sanding/polishing can remove patterns from wood."
        ]
      },
      {
        question: "What is the voltage of the wall printer?",
        answer: "VPJet series wall printer supports 110v~240v voltage. We also will provide you with the local electricity power plug based on your region."
      },
      {
        question: "Are there any other models of wall printers with different prices?",
        answer: "No, we only provide the ultimate flagship model to our customers. We do not manufacture numerous diluted models designed to sacrifice capability for price."
      },
      {
        question: "What is the weight of the VPJet series wall printer?",
        answer: "The overall weight of the VPJet vertical printer is about 90 kilograms. If the 5 tracks applicable to the ground are included, the total weight is about 120 kilograms. Thanks to our structural design, this machine can be easily dismantled into 5 parts for convenient transportation. The heaviest part weighs less than 25 kilograms."
      }
    ]
  },
  {
    title: "Purchasing, Support & Logistics",
    items: [
      {
        question: "How to order the VPJet wall printer?",
        answer: [
          "1. Contact Sales Representative",
          "2. Submit Purchase Order along with billing and shipping info",
          "3. Receive Proforma Invoice outlining all associated costs",
          "4. Payment Terms (30% deposit, 70% balance before shipping)",
          "5. Production Timeline (max 20 days)",
          "6. Shipping Options (Sea, Rail, Air, Land, or your own forwarder)",
          "7. Receiving Your Printer & checking packing list",
          "8. Warranty Activation on our website",
          "9. Schedule Training with our engineer"
        ]
      },
      {
        question: "What is the payment terms?",
        answer: "Bank transfer (T/T), 30% deposit, and 70% balance before shipping. Or you can pay via Alibaba, and you will have the platform guarantee."
      },
      {
        question: "How to deliver the printer, lead time and cost?",
        answer: "We can ship the printer worldwide. Transportation can be by sea, air, train, or land. Please contact us for the current shipping cost, as rates fluctuate frequently."
      },
      {
        question: "Can the Government subsidize the investment of purchasing the wall printer in EU?",
        answer: "Yes, in many European countries, local governments provide special funds and grants for entrepreneurial and innovative projects (such as digitalization or green machinery). You can visit your local government or chamber of commerce website for precise documentation."
      },
      {
        question: "How's the training course take place?",
        answer: [
          "If you bought the wall printer from our regional distributor, they will provide local on-site training.",
          "If you purchased directly from our factory in China, our team will provide comprehensive remote training via video call (WhatsApp, Zoom, etc).",
          "You will also have access to the owner's manual and our library of comprehensive video tutorials."
        ]
      },
      {
        question: "How's the after-sales technical support?",
        answer: [
          "You will have lifelong technical support from our engineering team. There are no extra fees for extended technical consultation.",
          "The best way to provide you with technical support is via WhatsApp, where you can have a video call with our engineer to troubleshoot the issue quickly.",
          "You can also use the Ticketing & Support system on our website. Our engineers typically respond within 12 hours."
        ]
      },
      {
        question: "What is the warranty terms?",
        answer: "We provide a standard 12-month manufacturer warranty from the date you receive the printer. This covers the main board, motors, and core structural components (consumables like printheads and ink systems are excluded unless defective upon arrival)."
      },
      {
        question: "How do I order accessories and spare parts in the future?",
        answer: "You can fill out the purchase order forms on our website to order spare parts or accessories, or simply contact your dedicated sales representative directly."
      }
    ]
  }
];
