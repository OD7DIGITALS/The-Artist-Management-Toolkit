import { FileText, Calendar, Music, Megaphone, DollarSign } from "lucide-react";

export default function TemplateSection() {
  const templateData = {
    startup: {
      title: "Startup Templates",
      icon: <FileText className="w-6 h-6" />,
      color: "blue",
      templates: [
        {
          name: "Artist Management Agreement",
          description: "Comprehensive contract template for artist-manager relationships"
        },
        {
          name: "Onboarding Checklist",
          description: "Complete checklist for bringing new artists into your management"
        },
        {
          name: "Business Plan Template",
          description: "Strategic business planning document for music management companies"
        },
        {
          name: "Artist Development Plan",
          description: "Framework for developing artist career paths and milestones"
        },
        {
          name: "Team Contact Sheet",
          description: "Organized contact database for industry professionals"
        },
        {
          name: "Legal Compliance Guide",
          description: "Essential legal requirements and compliance checklist"
        }
      ]
    },
    touring: {
      title: "Touring Templates",
      icon: <Calendar className="w-6 h-6" />,
      color: "green",
      templates: [
        {
          name: "Booking Advance Sheet",
          description: "Detailed information sheet for booking agents and venues"
        },
        {
          name: "Tour Budget Template",
          description: "Comprehensive budget planning for tours of all sizes"
        },
        {
          name: "Tour Itinerary",
          description: "Professional itinerary template for artists and crew"
        },
        {
          name: "Promoter Agreement",
          description: "Contract template for venue and promoter agreements"
        },
        {
          name: "Rider Template",
          description: "Technical and hospitality rider for live performances"
        },
        {
          name: "Crew Contact List",
          description: "Organized contact sheet for touring crew and vendors"
        }
      ]
    },
    recording: {
      title: "Recording Templates",
      icon: <Music className="w-6 h-6" />,
      color: "purple",
      templates: [
        {
          name: "Album Budget",
          description: "Complete budget planning for recording projects"
        },
        {
          name: "Metadata Sheet",
          description: "Organized template for song and album metadata"
        },
        {
          name: "Release Checklist",
          description: "Step-by-step checklist for music releases"
        },
        {
          name: "Distribution Guide",
          description: "Comprehensive guide to music distribution platforms"
        },
        {
          name: "Producer Agreement",
          description: "Contract template for producer collaborations"
        },
        {
          name: "Studio Booking Form",
          description: "Professional form for studio session planning"
        }
      ]
    },
    marketing: {
      title: "Marketing Templates",
      icon: <Megaphone className="w-6 h-6" />,
      color: "orange",
      templates: [
        {
          name: "Album Release Timeline",
          description: "Strategic timeline for album release campaigns"
        },
        {
          name: "Marketing Plan Template",
          description: "Comprehensive marketing strategy framework"
        },
        {
          name: "Social Media Calendar",
          description: "Content planning calendar for social media campaigns"
        },
        {
          name: "Playlist Targets",
          description: "Database of playlist curators and submission strategies"
        },
        {
          name: "Press Release Template",
          description: "Professional press release format for music announcements"
        },
        {
          name: "Media Contact List",
          description: "Organized database of music journalists and bloggers"
        }
      ]
    },
    money: {
      title: "Financial Templates",
      icon: <DollarSign className="w-6 h-6" />,
      color: "emerald",
      templates: [
        {
          name: "Profit & Loss Statement",
          description: "Financial tracking template for music businesses"
        },
        {
          name: "Bookkeeping Template",
          description: "Organized system for tracking income and expenses"
        },
        {
          name: "Invoice Template",
          description: "Professional invoice format for music services"
        },
        {
          name: "Cashflow Tracker",
          description: "Monthly cashflow planning and tracking tool"
        },
        {
          name: "Royalty Guide",
          description: "Comprehensive guide to music royalties and splits"
        },
        {
          name: "Budget Planner",
          description: "Annual budget planning template for artists and managers"
        }
      ]
    }
  };

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        icon: "text-blue-600",
        title: "text-blue-900"
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200", 
        icon: "text-green-600",
        title: "text-green-900"
      },
      purple: {
        bg: "bg-purple-50",
        border: "border-purple-200",
        icon: "text-purple-600",
        title: "text-purple-900"
      },
      orange: {
        bg: "bg-orange-50",
        border: "border-orange-200",
        icon: "text-orange-600",
        title: "text-orange-900"
      },
      emerald: {
        bg: "bg-emerald-50",
        border: "border-emerald-200",
        icon: "text-emerald-600",
        title: "text-emerald-900"
      }
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <>
      {/* Google Fonts import */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <section
        className="py-16 px-6 bg-gray-50"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <div className="max-w-[1200px] mx-auto space-y-16">
          {Object.entries(templateData).map(([key, section]) => {
            const colors = getColorClasses(section.color);
            
            return (
              <div key={key} id={key} className="scroll-mt-32">
                {/* Section Header */}
                <div className="text-center mb-12">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${colors.bg} ${colors.border} border mb-4`}>
                    <div className={colors.icon}>
                      {section.icon}
                    </div>
                  </div>
                  <h2 className={`text-3xl md:text-4xl font-bold ${colors.title} mb-4`}>
                    {section.title}
                  </h2>
                  <div className={`w-16 h-1 ${colors.bg} mx-auto rounded`}></div>
                </div>

                {/* Templates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.templates.map((template, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-200 cursor-pointer group"
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}>
                          <div className={`${colors.icon} text-sm`}>
                            📄
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                            {template.name}
                          </h3>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {template.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}