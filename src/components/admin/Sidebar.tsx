"use client"

import type React from "react"
import { useState } from "react"
import { ChevronDownIcon, ChevronRightIcon, MenuIcon, XIcon } from "lucide-react"
import type { Category } from "@/types/admin"

interface Sidebar {
  categories: Category[]
  onSelectSub: React.Dispatch<React.SetStateAction<{ catIndex: number; subIndex: number } | null>>
}

export default function ResponsiveSidebar({ categories, onSelectSub }: Sidebar) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [selectedSub, setSelectedSub] = useState<{ catIndex: number; subIndex: number } | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggle = (index: number) => setOpenIndex(openIndex === index ? null : index)

  const handleSubSelect = (catIndex: number, subIndex: number) => {
    const selection = { catIndex, subIndex }
    setSelectedSub(selection)
    onSelectSub(selection)
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <button
        className="fixed top-20 right-4 z-50 lg:hidden primary text-white p-2 rounded-lg shadow-lg hover:bg-red-700 transition-colors duration-200"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
      </button>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div
        className={`
        fixed right-0 top-16 h-screen bg-slate-800 border-l border-gray-600 shadow-xl flex flex-col
        rounded-tl-xl rounded-bl-xl
        transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}
        lg:translate-x-0 lg:w-80 w-72
      `}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-600">
          <h1 className="text-xl font-bold text-gray-100">دسته‌بندی محصولات</h1>
          <p className="text-sm text-gray-300 mt-1">انتخاب دسته و زیردسته</p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-gray-500 rounded-lg border border-gray-100 overflow-hidden">
              {/* Category Header */}
              <button
                className="w-full p-4 flex items-center justify-between hover:bg-gray-600 transition-colors duration-200 group"
                onClick={() => toggle(idx)}
              >
                <span className="text-gray-100 font-medium text-right flex-1">{cat.name}</span>
                <div className="text-gray-300 transition-transform duration-200">
                  {openIndex === idx ? (
                    <ChevronDownIcon className="w-5 h-5" />
                  ) : (
                    <ChevronRightIcon className="w-5 h-5" />
                  )}
                </div>
              </button>

              {/* Subcategories */}
              {openIndex === idx && (
                <div className="border-t border-gray-600 bg-gray-800/50">
                  {cat.subcategories.length > 0 ? (
                    <div className="p-2 space-y-1">
                      {cat.subcategories.map((sub, subIdx) => (
                        <button
                          key={subIdx}
                          className={`w-full p-3 text-right rounded-md transition-all duration-200 text-sm ${
                            selectedSub?.catIndex === idx && selectedSub?.subIndex === subIdx
                              ? "bg-gray-500 text-white shadow-sm"
                              : "hover:bg-gray-600 text-gray-200"
                          }`}
                          onClick={() => handleSubSelect(idx, subIdx)}
                        >
                          <span className="block">{sub.name}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-400 text-sm">زیردسته‌ای موجود نیست</div>
                  )}
                </div>
              )}
            </div>
          ))}

          {categories.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-sm">هیچ دسته‌بندی موجود نیست</div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
