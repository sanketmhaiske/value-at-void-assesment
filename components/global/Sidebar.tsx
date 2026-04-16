'use client'
import { Icon } from "@iconify/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname()
  const menu = [
    {
      name: "Overview",
      slug: "overview",
      link: "/overview",
      icon: 'pajamas:overview',
      iconSize: 20,
    },
    // {
    //   name: "Employers profile",
    //   slug: "employers-profile",
    //   link: "/employers-profile"
    // },
    {
      name: "Post a Job",
      slug: "post-a-job",
      link: "/post-a-job",
      icon: 'ei:plus',
      iconSize: 24,
    },
    {
      name: "My Jobs",
      slug: "my-jobs",
      link: "/my-jobs",
      icon: 'uit:bag',
      iconSize: 20,
    },
    // {
    //   name: "Saved Candidate",
    //   slug: "saved-candidate",
    //   link: "/saved-candidate"
    // },
    // {
    //   name: "Plans & Billing",
    //   slug: "plans-and-billing",
    //   link: "/plans-and-billing"
    // },
    // {
    //   name: "Settings",
    //   slug: "settings",
    //   link: "/settings"
    // },
  ]

  return (
    <div className="w-64 bg-white border-r border-(--border) p-4 flex flex-col justify-between fixed h-[calc(100vh-80px)]">
      <div>
        <h2 className="text-sm text-gray-400 mb-4">
          EMPLOYERS DASHBOARD
        </h2>

        <ul className="flex flex-col gap-4">
          {menu.map((item, i) => (
            <Link
              href={`/${item.slug}`}
              key={i}
              className={`px-3 py-2 cursor-pointer flex items-center gap-2 border-l-4  ${pathname === item.link ? 'bg-[#E5E6FB] text-[#5D5FEF]  border-[#5D5FEF]' : 'text-[#7E7E86] border-transparent'}`}
            >
              <Icon icon={item.icon} width={item.iconSize} height={ item.iconSize}/> {item.name}
            </Link>
          ))}
        </ul>
      </div>

      <div>
        <button className="text-gray-500 mb-6 flex items-center gap-2" onClick={() => {
          localStorage.removeItem('token')
          window.location.href = '/'
        }}>
          <Icon icon="material-symbols:logout-rounded" width="20" height="20" /> Log Out
        </button>
      </div>
    </div>
  );
}