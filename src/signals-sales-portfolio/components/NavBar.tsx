"use client"

import { Home, User, Briefcase, FileText, MessageCircle, Settings } from 'lucide-react'
import { NavBar as TubelightNavBar } from "@/components/ui/tubelight-navbar"

const navItems = [
  { name: "About", url: "#about", icon: User },
  { name: "Work", url: "#success-stories", icon: Briefcase },
  { name: "Process", url: "#timeline", icon: Settings },
  { name: "Contact", url: "#contact", icon: MessageCircle },
]

export default function NavBar() {
  return <TubelightNavBar items={navItems} />
}
