"use client";

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../AppContext";
import { MessageSquare, X, Send, Bot, Sparkles, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AIChatbot() {
  const { language } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Assalomu alaykum! Men sizning UzTravel sayohat yordamchingizman. Uzbekistan bo'ylab qanday yordam bera olaman?",
      time: "Hozir"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const presetQuestions = [
    { text: "Men Samarqanddaman.", reply: "Ajoyib! Samarqand - boqiylik shahri. Hozirda Registon maydoni, Go'ri Amir maqbarasi va Shohi Zinda ziyoratgohiga borishingiz mumkin. Shuningdek, mashhur Samarqand oshi va nonini tatib ko'rishni unutmang!" },
    { text: "200 ming so'mga mehmonxona top.", reply: "Toshkentdagi 'Hotel Uzbekistan' mehmonxonasida yoki Xivadagi kichik oilaviy mehmonxonalarda 200,000 so'mdan boshlanadigan qulay xonalar mavjud. Shuningdek, bizning Mehmonxonalar bo'limidan narxlar filtri orqali eng arzon variantlarni ko'rishingiz mumkin." },
    { text: "Oilaviy restoran tavsiya qil.", reply: "Oilangiz bilan tashrif buyurish uchun Toshkentdagi 'Caravan' milliy restoranini tavsiya qilaman. U yerda shinam milliy muhit va bolalar uchun qulayliklar bor. Samarqandda esa 'Samarqand Non & Osh Markazi' eng yaxshi tanlovdir." },
    { text: "Kechqurun qayerga borsam bo'ladi?", reply: "Toshkentda kechki payt 'Tashkent City Park'dagi musiqiy favvora hamda 'Broadway' sayilgoh ko'chasi juda chiroyli. Samarqandda esa Registondagi chiroqlar shousini tomosha qilish juda maroqli." },
    { text: "Eng yaxshi osh qayerda?", reply: "Eng mashhur va ulkan qozonlarda pishiriladigan osh Toshkentdagi 'Besh Qozon' (Osh Markazi)da. Samarqandda esa aralashtirilmasdan tayyorlanadigan 'Samarqandcha Osh'ni tatib ko'rishingiz lozim!" }
  ];

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let botReplyText = "Kechirasiz, bu mavzuda ma'lumot topa olmadim. Iltimos, boshqa savol bering yoki yuqoridagi tayyor savollardan foydalaning.";
      
      const matchedPreset = presetQuestions.find(
        q => q.text.toLowerCase().includes(text.toLowerCase()) || text.toLowerCase().includes(q.text.toLowerCase())
      );

      if (matchedPreset) {
        botReplyText = matchedPreset.reply;
      } else {
        // Simple keywords match
        const lowerText = text.toLowerCase();
        if (lowerText.includes("osh") || lowerText.includes("palov")) {
          botReplyText = "O'zbekistonning har bir viloyatida osh o'zgacha pishiriladi. Toshkentda 'Besh Qozon', Samarqandda esa mahalliy osh markazlari eng mashhurlaridir.";
        } else if (lowerText.includes("mehmonxona") || lowerText.includes("hotel") || lowerText.includes("yotoqxona")) {
          botReplyText = "Bizda Hilton, Lotte va ko'plab mahalliy mehmonxonalar mavjud. Profilingiz orqali bron qilsangiz, chegirmalarga ega bo'lasiz.";
        } else if (lowerText.includes("samarqand") || lowerText.includes("registon")) {
          botReplyText = "Samarqandda bo'lsangiz, Registon maydoni va Siyob bozoriga boring. Siyob bozoridan Samarqand nonlarini sovg'a sifatida sotib oling.";
        } else if (lowerText.includes("buxoro")) {
          botReplyText = "Buxoroda Minorai Kalon, Ark qal'asi va Lyabi-Xovuz kechki kafelari sizga unutilmas taassurot qoldiradi.";
        } else if (lowerText.includes("xiva")) {
          botReplyText = "Xivada 'Ichan Qal'a' ichida sayr qiling, u yerda Shivit Oshi va Tuxum Barak taomlarini tatib ko'ring.";
        } else if (lowerText.includes("rahmat") || lowerText.includes("tashakkur")) {
          botReplyText = "Sizga yordam berganimdan xursandman! O'zbekiston bo'ylab sayohatingiz maroqli o'tsin! 🇺🇿";
        }
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: "bot",
        text: botReplyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 text-white flex items-center justify-center shadow-[0_4px_25px_rgba(6,182,212,0.4)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.6)] cursor-pointer border border-cyan-300/20"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-16 right-0 w-96 max-w-[calc(100vw-2rem)] h-[500px] rounded-2xl border border-slate-800 bg-slate-950/95 shadow-2xl backdrop-blur-xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-slate-900 to-slate-950 border-b border-slate-850 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white flex items-center gap-1">
                    AI Travel Assistant <Sparkles className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  </h3>
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    Onlayn yordamchi
                  </span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs text-white shrink-0 ${msg.sender === 'user' ? 'bg-indigo-500' : 'bg-slate-800'}`}>
                    {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-cyan-400" />}
                  </div>
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed ${msg.sender === 'user' ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white rounded-tr-none' : 'bg-slate-900 text-slate-200 border border-slate-850 rounded-tl-none'}`}>
                    <p>{msg.text}</p>
                    <span className="block text-[9px] text-slate-400 mt-1 text-right">{msg.time}</span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[85%]">
                  <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-900 text-slate-200 rounded-tl-none flex items-center gap-1 border border-slate-850">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef}></div>
            </div>

            {/* Quick Presets */}
            {messages.length === 1 && (
              <div className="p-3 bg-slate-900/40 border-t border-slate-905/50 space-y-1.5">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-1">Tezkor savollar:</p>
                <div className="flex flex-col gap-1 max-h-28 overflow-y-auto">
                  {presetQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q.text)}
                      className="text-left text-xs p-1.5 rounded-lg bg-slate-900 border border-slate-850 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors"
                    >
                      {q.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 border-t border-slate-900 bg-slate-950 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Savolingizni yozing..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-white hover:opacity-90 transition-opacity"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
