"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/UI/Button"
import { Input } from "@/components/UI/Input"
import { Label } from "@/components/UI/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/UI/select"
import { X, Bold, Italic, Underline, List, ListOrdered, Link, Smile } from "lucide-react"
import type { Product, Category } from "@/types/admin"

interface ProductModalProps {
    isOpen: boolean
    onClose: () => void
    onSave: (product: Omit<Product, "id"> & { id?: string }) => void
    product?: Product | null
    categories: Category[]
  }
  
  export default function ProductModal({ isOpen, onClose, onSave, product, categories }: ProductModalProps) {
    const [formData, setFormData] = useState({
      name: "",
      image: "",
      categoryName: "",
      subcategoryName: "",
      description: "",
    })
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string>("")
    const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  
    const commonEmojis = [
      "😀",
      "😃",
      "😄",
      "😁",
      "😆",
      "😅",
      "😂",
      "🤣",
      "😊",
      "😇",
      "🙂",
      "🙃",
      "😉",
      "😌",
      "😍",
      "🥰",
      "😘",
      "😗",
      "😙",
      "😚",
      "😋",
      "😛",
      "😝",
      "😜",
      "🤪",
      "🤨",
      "🧐",
      "🤓",
      "😎",
      "🤩",
      "🥳",
      "😏",
      "😒",
      "😞",
      "😔",
      "😟",
      "😕",
      "🙁",
      "☹️",
      "😣",
      "👍",
      "👎",
      "👌",
      "✌️",
      "🤞",
      "🤟",
      "🤘",
      "🤙",
      "👈",
      "👉",
      "👆",
      "🖕",
      "👇",
      "☝️",
      "👋",
      "🤚",
      "🖐",
      "✋",
      "🖖",
      "👏",
    ]
  
    useEffect(() => {
      if (product) {
        setFormData({
          name: product.name ?? "",
          image: product.image ?? "",
          categoryName: product.categoryName ?? "",
          subcategoryName: product.subcategoryName ?? "",
          description: product.description ?? "",
        })
        setPreviewUrl(product.image ?? "")
      } else {
        setFormData({
          name: "",
          image: "",
          categoryName: "",
          subcategoryName: "",
          description: "",
        })
        setPreviewUrl("")
        setSelectedFile(null)
      }
    }, [product, isOpen])
  
    const insertTextAtCursor = (textarea: HTMLTextAreaElement, text: string) => {
      const start = textarea.selectionStart
      const end = textarea.selectionEnd
      const value = textarea.value
      const newValue = value.substring(0, start) + text + value.substring(end)
  
      setFormData((prev) => ({ ...prev, description: newValue }))
  
      // Set cursor position after inserted text
      setTimeout(() => {
        textarea.focus()
        textarea.setSelectionRange(start + text.length, start + text.length)
      }, 0)
    }
  
    const formatText = (format: string) => {
      const textarea = document.getElementById("description-textarea") as HTMLTextAreaElement
      if (!textarea) return
  
      const start = textarea.selectionStart
      const end = textarea.selectionEnd
      const selectedText = textarea.value.substring(start, end)
  
      let formattedText = ""
  
      switch (format) {
        case "bold":
          formattedText = `**${selectedText || "متن پررنگ"}**`
          break
        case "italic":
          formattedText = `*${selectedText || "متن کج"}*`
          break
        case "underline":
          formattedText = `__${selectedText || "متن زیرخط‌دار"}__`
          break
        case "list":
          formattedText = `\n• ${selectedText || "آیتم لیست"}`
          break
        case "orderedList":
          formattedText = `\n1. ${selectedText || "آیتم شماره‌دار"}`
          break
        case "link":
          const url = prompt("لینک را وارد کنید:")
          if (url) {
            formattedText = `[${selectedText || "متن لینک"}](${url})`
          }
          break
      }
  
      if (formattedText) {
        insertTextAtCursor(textarea, formattedText)
      }
    }
  
    const insertEmoji = (emoji: string) => {
      const textarea = document.getElementById("description-textarea") as HTMLTextAreaElement
      if (textarea) {
        insertTextAtCursor(textarea, emoji)
      }
      setShowEmojiPicker(false)
    }
  
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        setSelectedFile(file)
        const url = URL.createObjectURL(file)
        setPreviewUrl(url)
        const timestamp = Date.now()
        const fileName = `${timestamp}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`
        setFormData((prev) => ({ ...prev, image: `/images/products/${fileName}` }))
      }
    }
  
    const handleCategoryChange = (categoryName: string) => {
      setFormData((prev) => ({ ...prev, categoryName, subcategoryName: "" }))
    }
  
    const handleSave = () => {
      if (!formData.name || !formData.categoryName || !formData.subcategoryName) {
        alert("لطفاً تمام فیلدهای اجباری را پر کنید")
        return
      }
  
      onSave({
        ...(product?.id && { id: product.id }),
        name: formData.name,
        image: formData.image,
        categoryName: formData.categoryName,
        subcategoryName: formData.subcategoryName,
        description: formData.description,
      })
      onClose()
    }
  
    const selectedCategory = categories.find((cat) => cat.name === formData.categoryName)
    const subcategories = selectedCategory?.subcategories || []
  
    if (!isOpen) return null
  
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
  
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-red-800 to-red-700">
            <h2 className="text-2xl font-bold text-white">{product ? "ویرایش کالا" : "افزودن کالا"}</h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20 rounded-full p-2">
              <X className="w-5 h-5" />
            </Button>
          </div>
  
          <div className="p-6 space-y-6">
            <div className="space-y-3">
              <Label className="text-lg font-semibold text-gray-800">تصویر کالا:</Label>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  className="bg-gray-100 hover:bg-gray-200 border-2 border-dashed border-gray-300 px-6 py-3 rounded-lg"
                  onClick={() => document.getElementById("file-input")?.click()}
                >
                  Browse
                </Button>
                <input id="file-input" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                <div className="flex-1 p-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600">
                  {selectedFile ? selectedFile.name : formData.image || "فایلی انتخاب نشده"}
                </div>
              </div>
              {previewUrl && (
                <div className="mt-4">
                  <div className="relative w-32 h-32 rounded-lg border-2 border-gray-200 overflow-hidden bg-gray-100 flex items-center justify-center">
                    <Image
                      src={previewUrl || "/placeholder.svg"}
                      alt="پیش‌نمایش"
                      width={120}
                      height={120}
                      className="object-cover w-full h-full"
                      onError={(e) => {
                        const target = e.currentTarget
                        target.style.display = "none"
                        const parent = target.parentElement
                        if (parent) {
                          parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 text-sm font-medium">تصویر</div>`
                        }
                      }}
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    نکته: تصویر فقط برای پیش‌نمایش است. برای ذخیره واقعی، فایل را در پوشه public/images/products قرار دهید.
                  </p>
                </div>
              )}
            </div>
  
            <div className="space-y-3">
              <Label className="text-lg font-semibold text-gray-800">نام کالا:</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full p-4 text-lg border-2 border-gray-300 rounded-lg focus:border-red-500 focus:ring-2 focus:ring-red-200"
                placeholder="نام محصول را وارد کنید"
              />
            </div>
  
            <div className="space-y-3">
              <Label className="text-lg font-semibold text-gray-800">دسته بندی:</Label>
              <Select value={formData.categoryName} onValueChange={handleCategoryChange}>
                <SelectTrigger className="w-full p-4 text-lg border-2 border-gray-300 rounded-lg">
                  <SelectValue placeholder="دسته بندی را انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.name} value={category.name}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
  
            {formData.categoryName && (
              <div className="space-y-3">
                <Label className="text-lg font-semibold text-gray-800">زیر دسته:</Label>
                <Select
                  value={formData.subcategoryName}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, subcategoryName: value }))}
                >
                  <SelectTrigger className="w-full p-4 text-lg border-2 border-gray-300 rounded-lg">
                    <SelectValue placeholder="زیر دسته را انتخاب کنید" />
                  </SelectTrigger>
                  <SelectContent>
                    {subcategories.map((sub) => (
                      <SelectItem key={sub.name} value={sub.name}>
                        {sub.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
  
            <div className="space-y-3">
              <Label className="text-lg font-semibold text-gray-800">توضیحات:</Label>
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                <div className="flex items-center gap-1 p-2 bg-gray-50 border-b border-gray-300">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("bold")}
                    className="h-8 w-8 p-0 hover:bg-gray-200"
                    title="پررنگ"
                  >
                    <Bold className="w-4 h-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("italic")}
                    className="h-8 w-8 p-0 hover:bg-gray-200"
                    title="کج"
                  >
                    <Italic className="w-4 h-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("underline")}
                    className="h-8 w-8 p-0 hover:bg-gray-200"
                    title="زیرخط‌دار"
                  >
                    <Underline className="w-4 h-4" />
                  </Button>
                  <div className="w-px h-6 bg-gray-300 mx-1" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("list")}
                    className="h-8 w-8 p-0 hover:bg-gray-200"
                    title="لیست"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("orderedList")}
                    className="h-8 w-8 p-0 hover:bg-gray-200"
                    title="لیست شماره‌دار"
                  >
                    <ListOrdered className="w-4 h-4" />
                  </Button>
                  <div className="w-px h-6 bg-gray-300 mx-1" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("link")}
                    className="h-8 w-8 p-0 hover:bg-gray-200"
                    title="لینک"
                  >
                    <Link className="w-4 h-4" />
                  </Button>
                  <div className="relative">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                      className="h-8 w-8 p-0 hover:bg-gray-200"
                      title="ایموجی"
                    >
                      <Smile className="w-4 h-4" />
                    </Button>
                    {showEmojiPicker && (
                      <div className="absolute top-10 left-0 bg-white border border-gray-300 rounded-lg shadow-lg p-2 z-10 w-64">
                        <div className="grid grid-cols-10 gap-1 max-h-32 overflow-y-auto">
                          {commonEmojis.map((emoji, index) => (
                            <button
                              key={index}
                              onClick={() => insertEmoji(emoji)}
                              className="w-6 h-6 text-lg hover:bg-gray-100 rounded flex items-center justify-center"
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <textarea
                  id="description-textarea"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  className="w-full min-h-[120px] p-4 resize-none focus:outline-none focus:ring-2 focus:ring-red-200 text-right"
                  placeholder="توضیحات محصول را وارد کنید..."
                  dir="rtl"
                />
              </div>
            </div>
  
            <div className="flex justify-center pt-6">
              <Button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                ذخیره
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
