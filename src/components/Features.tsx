import React from 'react';
import { useTranslation } from 'react-i18next';
import { Cpu, Zap, Wifi, Droplet, Target, RefreshCw, FastForward, Maximize, MonitorPlay, Pipette, ShieldCheck, PaintRoller } from 'lucide-react';
import { motion } from 'motion/react';

export default function Features() {
  const { t } = useTranslation();

  const techFeatures = [
    {
      icon: Cpu,
      titleKey: 'features.printhead_title',
      descKey: 'features.printhead_desc',
      defaultTitle: '7th Gen Micro-Piezo Printhead',
      defaultDesc: 'Authentic EPSON printheads deliver up to 2400dpi / 16pass ultra-HD resolution.'
    },
    {
      icon: Zap,
      titleKey: 'features.uv_title',
      descKey: 'features.uv_desc',
      defaultTitle: 'Air-Cooled LED UV Curing',
      defaultDesc: 'Double UV lamps provide instant curing on glass, metal, tile, wood, canvas and brick. 80% smaller than water-cooled systems.'
    },
    {
      icon: Droplet,
      titleKey: 'features.cmykw_title',
      descKey: 'features.cmykw_desc',
      defaultTitle: 'CMYK + True White Printing',
      defaultDesc: 'Our 5-color system enables vivid murals on any dark background, with independent white ink handling.'
    },
    {
      icon: Target,
      titleKey: 'features.smart_tracking_title',
      descKey: 'features.smart_tracking_desc',
      defaultTitle: 'Ultrasonic Target Tracking',
      defaultDesc: 'Dual American Banner ultrasonic sensors automatically adapt to curved or uneven walls, maintaining a perfect millimeter-exact print distance.'
    },
    {
      icon: RefreshCw,
      titleKey: 'features.recovery_title',
      descKey: 'features.recovery_desc',
      defaultTitle: 'Seamless Power-Cut Recovery',
      defaultDesc: 'Never worry about sudden power outages or weather interruptions. Precise laser calibration resumes the print exactly where it stopped.'
    },
    {
      icon: FastForward,
      titleKey: 'features.white_skip_title',
      descKey: 'features.white_skip_desc',
      defaultTitle: 'Intelligent White Skip',
      defaultDesc: 'Accelerates your workflow significantly. The print head cleverly skips uncolored areas, saving precious print time.'
    },
    {
      icon: Maximize,
      titleKey: 'features.stitching_title',
      descKey: 'features.stitching_desc',
      defaultTitle: 'Unlimited Stitching (Up to 10m)',
      defaultDesc: 'With custom extendable vertical poles and smart stitching software, construct massive continuous murals up to 10 meters high.'
    },
    {
      icon: Pipette,
      titleKey: 'features.ink_alarm_title',
      descKey: 'features.ink_alarm_desc',
      defaultTitle: 'Smart Ink Management',
      defaultDesc: 'Equipped with a live ink level alarm and 5x 260ml tanks. Includes a dedicated stirrer for the white ink.'
    },
    {
      icon: ShieldCheck,
      titleKey: 'features.maintenance_title',
      descKey: 'features.maintenance_desc',
      defaultTitle: 'Auto-Maintenance System',
      defaultDesc: 'Built-in automatic maintenance programs and capping stations protect your printheads during extended vacations.'
    },
    {
      icon: PaintRoller,
      titleKey: 'features.floor_printer_title',
      descKey: 'features.floor_printer_desc',
      defaultTitle: 'Floor Printer Ecosystem',
      defaultDesc: 'Expand your business. The worlds first Floor Printer is available for 3D parking spots and premium ground decorations.'
    },
    {
      icon: MonitorPlay,
      titleKey: 'features.software_title',
      descKey: 'features.software_desc',
      defaultTitle: 'Pro RIP Software Supported',
      defaultDesc: 'Compatible with US PhotoPrint / SAi FlexiPrint RIP for flawless color calibration, spanning across 13 major languages.'
    }
  ];

  return (
    <section id="features" className="py-24 bg-[#0F1115] border-t border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              {t('features.title', 'Industrial-Grade Innovations')}
            </h2>
            <p className="text-xl text-gray-400">
              {t('features.subtitle', 'Discover the groundbreaking technologies powering our latest VPJet4.0 and wall printing ecosystems.')}
            </p>
          </div>
          <div className="bg-[#161B22] border border-blue-500/30 p-6 rounded-xl max-w-sm flex-shrink-0 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
             <Wifi className="w-8 h-8 text-blue-400 mb-3" />
             <h3 className="text-lg font-bold text-white mb-2">{t('features.vpjet_title', 'VPJet4.0 Next-Gen Architecture')}</h3>
             <p className="text-sm text-gray-400 leading-relaxed">{t('features.vpjet_desc', 'Features an ultra-stable industrial structure, Gigabit tablet remote control, and a dual horizontal driving system (4 wheels & 5 rails gear).')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-[#161B22] p-6 rounded-xl border border-white/5 hover:bg-white/5 hover:border-white/10 transition-all group"
              >
                <div className="w-10 h-10 rounded bg-blue-600/10 text-blue-400 flex items-center justify-center mb-5 group-hover:bg-blue-600/20 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-3">
                  {t(feature.titleKey, feature.defaultTitle)}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {t(feature.descKey, feature.defaultDesc)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
