/**
 * ============================================================================
 * COMED KKU SMART SUPPORT & MULTI-TIER AI ENGINE
 * สาขาวิชาคอมพิวเตอร์ศึกษา คณะศึกษาศาสตร์ มหาวิทยาลัยขอนแก่น
 * ============================================================================
 * Features:
 * 1. Tier 1: Real-time In-Memory / Supabase Knowledge Base Semantic Matcher
 * 2. Tier 2: Free AI Inference via Pollinations.ai (RAG Dynamic Knowledge Injection)
 * 3. Tier 3: Google Gemini Free Tier Integration (context-aware deep reasoning)
 * 4. Rich Markdown, Images, Badges, Tables & External Link Confirmation Guard
 * 5. Supabase Realtime Ticketing & Live Chat Sync for Student <-> Staff
 * ============================================================================
 */

(function(window) {
  'use strict';

  // Fallback Embedded Knowledge Base with rich formatting, badges, tables and image banners
  const EMBEDDED_KB = [
    {
      category: 'payments',
      question: 'ค่าเสื้อสาขาวิชาเอกคอมพิวเตอร์ศึกษา ราคาเท่าไหร่ และชำระอย่างไร?',
      answer: `👕 **ค่าเสื้อสาขาวิชาเอกคอมพิวเตอร์ศึกษา (COMED 69)**

| รายการขนาดเสื้อ | ราคาต่อตัว | รายละเอียด |
| :--- | :---: | :--- |
| **ไซส์ปกติ (S - 2XL)** | **390 บาท** | รวมค่าสกรีนและเนื้อผ้าอย่างดี |
| **ไซส์พิเศษ (3XL ขึ้นไป)** | **410 บาท** | บวกเพิ่ม 20 บาท |

🔗 **ช่องทางการชำระเงิน:**
สามารถเข้าไปตรวจสอบรายชื่อ เลือกไซส์ และแนบสลิปผ่านระบบ [หน้ารับชำระเงินค่าเสื้อ (payment.html)](payment.html) ได้โดยตรงเลยครับ

![ตัวอย่างเสื้อสาขาวิชา](https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop)`,
      keywords: ['ค่าเสื้อ', 'เสื้อเอก', '390', '410', 'ขนาดเสื้อ', 'ชำระเงินค่าเสื้อ', 'ไซส์เสื้อ', 'ราคาเสื้อ']
    },
    {
      category: 'payments',
      question: 'ค่าทำป้ายสาขาวิชาเอก (PAIMAI69) ราคาเท่าไหร่?',
      answer: `🏷️ **ค่าทำป้ายสาขาวิชาเอกสำหรับนักศึกษาชั้นปีที่ 1 (COMED 69)**
- **ยอดชำระ:** <span class="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">190.00 บาท / คน</span>
- **สถานะ:** เปิดให้ยืนยันสิทธิ์และแนบสลิป
- **ลิงก์ดำเนินการ:** สามารถเข้าชำระได้ที่ [ระบบชำระเงินค่าทำป้าย (payment.html?camp=paimai69)](payment.html?camp=paimai69)`,
      keywords: ['ค่าทำป้าย', 'ป้ายชื่อ', '190', 'paimai', 'ป้ายสาขา', 'ป้าย']
    },
    {
      category: 'calendar',
      question: 'ช่วงเวลาเปิด-ปิดภาคเรียน และปฏิทินการศึกษาตรวจสอบได้ที่ไหน?',
      answer: `📅 **ปฏิทินกิจกรรมและการศึกษา (Academic Calendar)**
- ตรวจสอบกำหนดการลงทะเบียน วันเปิด-ปิดภาคเรียน และวันสอบกลางภาค/ปลายภาคได้ที่ [ปฏิทินกิจกรรมสาขา (Calendar.html)](Calendar.html)
- หรือตรวจสอบประกาศทางการจากสำนักบริหารและพัฒนาวิชาการ มข. ที่ [reg.kku.ac.th](https://reg.kku.ac.th)`,
      keywords: ['ปฏิทิน', 'วันสอบ', 'เปิดเทอม', 'ปิดเทอม', 'ลงทะเบียน', 'calendar', 'ตารางเรียน', 'วันหยุด']
    },
    {
      category: 'documents',
      question: 'ดาวน์โหลดเอกสาร แบบฟอร์มคำร้อง และสไลด์การเรียนได้ที่ไหน?',
      answer: `📁 **คลังเอกสารและดาวน์โหลด (Documents & Storage)**
- **คลังเอกสารและคำร้อง:** [ระบบดาวน์โหลดเอกสาร (download.html)](download.html) (มีระบบ Preview ดูตัวอย่างก่อนโหลด)
- **คลังไฟล์ Cloud Drive สาขา:** [Cloud Storage (storage.html)](storage.html)`,
      keywords: ['ดาวน์โหลด', 'เอกสาร', 'แบบฟอร์ม', 'ไฟล์เรียน', 'download', 'storage', 'ไดรฟ์', 'pdf']
    },
    {
      category: 'professors',
      question: 'ช่องทางติดต่ออาจารย์ที่ปรึกษาและคณาจารย์ประจำสาขาวิชา',
      answer: `👨‍🏫 **คณาจารย์ประจำสาขาวิชาคอมพิวเตอร์ศึกษา**
- **ที่ตั้งห้องพักอาจารย์:** อาคาร 1 คณะศึกษาศาสตร์ มหาวิทยาลัยขอนแก่น
- **อีเมลทางการสาขา:** [comed@kku.ac.th](mailto:comed@kku.ac.th)
- หรือหากต้องการส่งข้อความสอบถาม สามารถกดปุ่ม **"🙋‍♂️ ขอคุยกับเจ้าหน้าที่"** เพื่อฝากเรื่องไว้ได้ครับ`,
      keywords: ['อาจารย์', 'อาจารย์ที่ปรึกษา', 'คณะศึกษาศาสตร์', 'ติดต่ออาจารย์', 'ห้องพักอาจารย์', 'เบอร์อาจารย์']
    },
    {
      category: 'activities',
      question: 'กิจกรรมบายเนียร์และค่ายวิชาการจัดขึ้นเมื่อใด?',
      answer: `🎉 **กิจกรรมและค่ายสาขาวิชาคอมพิวเตอร์ศึกษา**
ติดตามรายละเอียดวัน เวลา สถานที่ และกำหนดการกิจกรรมต่าง ๆ (เช่น ค่ายวิชาการ, บายเนียร์, กิจกรรมสานสัมพันธ์) ได้ที่หน้า [แผนงานและกิจกรรม (Plans.html)](Plans.html) และ [ระบบ EventClass (eventclass.html)](eventclass.html)`,
      keywords: ['กิจกรรม', 'บายเนียร์', 'ค่าย', 'event', 'แผนงาน', 'plans', 'งานสาขา']
    }
  ];

  class ComedSupportEngine {
    constructor() {
      this.kbArticles = [...EMBEDDED_KB];
      this.currentTicket = null;
      this.realtimeSub = null;
      this.realtimeTicketId = null;
      this.requestedTicketId = null;
      this.realtimeGeneration = 0;
      this.realtimeQueue = Promise.resolve();
      this.realtimeReady = null;
      this.onMessageCallback = null;
      this.isOnline = navigator.onLine;
      this.geminiApiKey = localStorage.getItem('COMED_GEMINI_API_KEY') || '';
      
      // Auto-load dynamic articles from Supabase
      this.fetchKnowledgeBaseFromCloud();
    }

    getSupabase() {
      if (typeof window.getSupabaseClient === 'function') {
        return window.getSupabaseClient();
      }
      if (window.supabase && window.SUPABASE_CONFIG) {
        return window.supabase.createClient(window.SUPABASE_CONFIG.url, window.SUPABASE_CONFIG.anonKey);
      }
      return null;
    }

    /**
     * ดึงคลังข้อมูลทางการจาก Supabase kb_articles
     */
    async fetchKnowledgeBaseFromCloud() {
      const sb = this.getSupabase();
      if (!sb) return this.kbArticles;
      try {
        const { data, error } = await sb.from('kb_articles')
          .select('*')
          .eq('is_published', true)
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data) && data.length > 0) {
          this.kbArticles = data;
          console.log(`[SupportEngine] Loaded ${data.length} dynamic KB articles from Cloud.`);
        }
      } catch (err) {
        console.warn("[SupportEngine] Cloud KB fetch fallback to embedded:", err);
      }
      return this.kbArticles;
    }

    /**
     * Tier 1: Search Knowledge Base via Keyword Semantic Matching
     */
    searchKnowledgeBase(query) {
      if (!query || typeof query !== 'string') return null;
      const clean = query.toLowerCase().trim();
      const tokens = clean.split(/[\s,+/_-]+/).filter(t => t.length > 1);

      let bestMatch = null;
      let highestScore = 0;

      this.kbArticles.forEach(item => {
        let score = 0;
        const qText = (item.question || '').toLowerCase();
        const aText = (item.answer || '').toLowerCase();
        const kwList = Array.isArray(item.keywords) ? item.keywords.map(k => String(k).toLowerCase()) : [];

        // Exact question match
        if (qText.includes(clean)) score += 10;
        if (clean.includes(qText)) score += 8;

        // Keyword matches
        tokens.forEach(tok => {
          if (kwList.some(k => k.includes(tok) || tok.includes(k))) score += 4;
          if (qText.includes(tok)) score += 3;
          if (aText.includes(tok)) score += 1;
        });

        if (score > highestScore) {
          highestScore = score;
          bestMatch = item;
        }
      });

      // Threshold check
      if (highestScore >= 3) {
        return {
          article: bestMatch,
          confidence: Math.min(100, highestScore * 10),
          source: 'knowledge_base'
        };
      }
      return null;
    }

    /**
     * Tier 2: Free Unlimited AI Inference via Pollinations.ai with Dynamic Knowledge Context (RAG)
     */
    async queryPollinationsAI(prompt, contextMessages = []) {
      const systemPrompt = `คุณคือ "COMED AI Assistant" ผู้ช่วยปัญญาประดิษฐ์อัจฉริยะประจำสาขาวิชาคอมพิวเตอร์ศึกษา (COMED KKU) คณะศึกษาศาสตร์ มหาวิทยาลัยขอนแก่น
- ตอบอย่างสุภาพ รวดเร็ว และเป็นมิตรต่อนักศึกษา
- จัดรูปแบบให้อ่านง่าย: ใช้ **ตัวหนา** เน้นหัวข้อ/ราคา/กำหนดการ, ใช้ bullet point (-) แจกแจงข้อย่อย, ใช้ตาราง Markdown เมื่อเป็นการเปรียบเทียบ
- สามารถแนบลิงก์หน้าเว็บที่เกี่ยวข้อง เช่น [ชำระเงิน (payment.html)](payment.html), [ปฏิทิน (Calendar.html)](Calendar.html), [ดาวน์โหลด (download.html)](download.html)
- สามารถแนบภาพ Markdown เช่น ![ตัวอย่าง](assets/images/logo.png)`;

      // Dynamic Context: Find top 1-2 most relevant KB articles instead of dumping the whole database
      const matched = this.searchKnowledgeBase(prompt);
      let kbSnippet = '';
      if (matched && matched.article) {
        kbSnippet = `\nข้อมูลอ้างอิงจากคลังความรู้สาขา:\n- เรื่อง: ${matched.article.question}\n- รายละเอียด: ${matched.article.answer}`;
      }

      // Method 1: Try POST to Pollinations (avoids 431 URL length limit)
      try {
        const postRes = await fetch('https://text.pollinations.ai/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [
              { role: 'system', content: systemPrompt + kbSnippet },
              { role: 'user', content: prompt }
            ],
            model: 'openai-fast'
          })
        });

        if (postRes.ok) {
          const text = await postRes.text();
          if (text && text.trim().length > 0 && !text.includes('Free limit reached')) {
            return {
              answer: text.trim(),
              source: 'pollinations_ai',
              model: 'Pollinations Smart AI'
            };
          }
        }
      } catch (postErr) {
        console.warn("[SupportEngine] Pollinations POST attempt failed:", postErr);
      }

      // Method 2: Short GET query with compact context (keeps URL < 500 chars to prevent 431)
      try {
        const compactPrompt = `[COMED Assistant] ตอบสั้นกระชับ สวยงาม มีตัวหนา ลิสต์ข้อย่อย:${kbSnippet ? kbSnippet.slice(0, 200) : ''} คำถาม: ${prompt.slice(0, 150)}`;
        const url = 'https://text.pollinations.ai/' + encodeURIComponent(compactPrompt) + '?model=openai-fast';
        const getRes = await fetch(url);
        if (getRes.ok) {
          const text = await getRes.text();
          if (text && text.trim().length > 0 && !text.includes('Free limit reached')) {
            return {
              answer: text.trim(),
              source: 'pollinations_ai',
              model: 'Pollinations AI'
            };
          }
        }
      } catch (getErr) {
        console.warn("[SupportEngine] Pollinations GET attempt failed:", getErr);
      }

      return null;
    }

    /**
     * Tier 3: Google Gemini Free Tier API (Optional high-reasoning engine)
     */
    async queryGeminiAI(prompt, apiKey, attachments = []) {
      const key = apiKey || this.geminiApiKey;
      if (!key) return null;

      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`;
        
        let kbContextText = '';
        if (Array.isArray(this.kbArticles) && this.kbArticles.length > 0) {
          kbContextText = '\n\n[ข้อมูลทางการในคลังความรู้สาขาวิชา]:\n' + 
            this.kbArticles.slice(0, 8).map((a, i) => `- ${a.question}: ${a.answer}`).join('\n');
        }

        const imgUrls = (attachments || []).filter(a => a && a.url && (a.type === 'image' || /\.(jpg|jpeg|png|webp|gif)/i.test(a.url))).map(a => a.url);
        const imgNote = imgUrls.length > 0 ? `\n[ผู้ใช้แนบรูปภาพมาด้วย: ${imgUrls.join(', ')} กรุณาช่วยอธิบายหรือแนะนำจากบริบทคำถามและรูปภาพ]` : '';
        const instruction = `คุณคือ COMED AI Assistant ตอบคำถามนี้โดยจัดรูปแบบให้อ่านง่าย มีตัวหนา ลิสต์ข้อย่อย ลิงก์ และตารางเปรียบเทียบเมื่อเหมาะสม:${kbContextText}${imgNote}\n\nคำถาม: "${prompt}"`;

        const bodyData = {
          contents: [{ parts: [{ text: instruction }] }],
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 1200
          }
        };

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bodyData)
        });

        if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          this.trackAIUsage('gemini', text.length);
          return {
            answer: text.trim(),
            source: 'gemini_flash',
            model: 'Gemini 2.5 Flash'
          };
        }
      } catch (err) {
        console.warn("[SupportEngine] Gemini API error:", err);
      }
      return null;
    }

    trackAIUsage(source, chars = 0) {
      try {
        const today = new Date().toISOString().slice(0, 10);
        const raw = JSON.parse(localStorage.getItem('COMED_AI_USAGE_STATS') || '{}');
        const stats = raw.date === today ? raw : { date: today, geminiCalls: 0, pollinationsCalls: 0, kbHits: 0, estimatedTokens: 0 };
        if (source === 'gemini') stats.geminiCalls++;
        else if (source === 'pollinations') stats.pollinationsCalls++;
        else stats.kbHits++;
        stats.estimatedTokens += Math.ceil(chars / 3);
        localStorage.setItem('COMED_AI_USAGE_STATS', JSON.stringify(stats));
      } catch (e) {}
    }

    /**
     * Hybrid Multi-Tier AI Analysis Engine
     */
    async askSmartAI(userPrompt, contextMessages = [], attachments = []) {
      const cacheKey = (userPrompt || '').trim().toLowerCase();
      this._responseCache = this._responseCache || new Map();
      if (cacheKey && this._responseCache.has(cacheKey)) {
        return { ...this._responseCache.get(cacheKey), cached: true };
      }

      // Step 1: Knowledge Base Match (Direct hits are formatted with rich text)
      const kbMatch = this.searchKnowledgeBase(userPrompt);
      if (kbMatch && kbMatch.confidence >= 60) {
        return {
          answer: kbMatch.article.answer,
          matchedQuestion: kbMatch.article.question,
          category: kbMatch.article.category,
          source: 'knowledge_base',
          confidence: kbMatch.confidence
        };
      }

      // Step 2: Try Gemini if Key available
      if (this.geminiApiKey) {
        const geminiRes = await this.queryGeminiAI(userPrompt, this.geminiApiKey, attachments);
        if (geminiRes) return geminiRes;
      }

      // Step 2.5: Try Groq (/api/groq-chat - Llama 3.3 70B)
      try {
        const groqKey = localStorage.getItem('COMED_GROQ_API_KEY') || '';
        const gRes = await fetch('/api/groq-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: userPrompt, apiKey: groqKey })
        });
        if (gRes.ok) {
          const gData = await gRes.json();
          if (gData && gData.answer) {
            return { answer: gData.answer.trim(), source: 'groq_ai', model: gData.model || 'Groq Llama 3.3 70B' };
          }
        }
      } catch (e) {}

      // Step 3: Try Cloudflare Workers AI (/api/ai-chat - Free, No API Key)
      try {
        const cfRes = await fetch('/api/ai-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: userPrompt, attachments })
        });
        if (cfRes.ok) {
          const cfData = await cfRes.json();
          if (cfData && cfData.answer) {
            return { answer: cfData.answer.trim(), source: 'workers_ai', model: cfData.model || 'Cloudflare Workers AI' };
          }
        }
      } catch (e) {}

      // Step 4: Run Pollinations Free AI Fallback
      const aiRes = await this.queryPollinationsAI(userPrompt, contextMessages);
      if (aiRes) return aiRes;

      // Step 4: Fallback to best guess from Knowledge Base
      if (kbMatch) {
        return {
          answer: kbMatch.article.answer + "\n\n*(หมายเหตุ: คำตอบนี้อ้างอิงจากหัวข้อที่ใกล้เคียงที่สุดในคลังข้อมูลสาขาวิชา หากต้องการข้อมูลเฉพาะเจาะจงเพิ่มเติม สามารถกดปุ่มขอคุยกับเจ้าหน้าที่ด้านล่างได้เลยครับ)*",
          matchedQuestion: kbMatch.article.question,
          source: 'knowledge_base_fuzzy',
          confidence: kbMatch.confidence
        };
      }

      // Ultimate Fallback
      return {
        answer: "ขออภัยครับ คำถามนี้ยังไม่มีระบุในคลังข้อมูลของสาขาโดยตรง เพื่อความถูกต้องสมบูรณ์และรวดเร็ว คุณสามารถกดปุ่ม **'🙋‍♂️ ขอคุยกับเจ้าหน้าที่'** ด้านล่างเพื่อให้แอดมินสาขาเข้ามาช่วยตอบข้อมูลได้ทันทีครับ!",
        source: 'system_fallback',
        confidence: 0
      };
    }

    /**
     * สร้างหรือดึง Support Ticket ใน Supabase
     */
    async getOrCreateTicket(userData = {}) {
      const sb = this.getSupabase();
      if (!sb) {
        throw new Error("ไม่สามารถเชื่อมต่อฐานข้อมูล Supabase ได้ กรุณาตรวจสอบอินเทอร์เน็ต");
      }

      const ticketCode = 'TIC-' + Math.floor(100000 + Math.random() * 900000);
      const payload = {
        ticket_code: ticketCode,
        user_name: userData.name || 'ผู้ติดต่อทั่วไป',
        user_email: userData.email || '',
        user_phone: userData.phone || '',
        student_id: userData.studentId || '',
        topic: userData.topic || 'สอบถามข้อมูลทั่วไป',
        status: 'open',
        mode: 'ai',
        last_message: userData.initialMessage || 'เริ่มการสนทนา',
        last_message_at: new Date().toISOString()
      };

      const { data, error } = await sb.from('support_tickets')
        .insert([payload])
        .select()
        .single();

      if (error) {
        console.error("[SupportEngine] Create ticket error:", error);
        throw error;
      }

      this.currentTicket = data;
      return data;
    }

    /**
     * ส่งข้อความลงตาราง support_messages ใน Supabase
     */
    async sendMessage(ticketId, senderType, senderName, messageText, attachments = [], voiceMeta = {}) {
      const sb = this.getSupabase();
      if (!sb || !ticketId) return null;

      const payload = {
        ticket_id: ticketId,
        sender_type: senderType,
        sender_name: senderName,
        message: messageText,
        attachments: attachments,
        voice_transcription: voiceMeta.transcription || null,
        voice_duration: voiceMeta.duration || null,
        created_at: new Date().toISOString()
      };

      let { data, error } = await sb.from('support_messages')
        .insert([payload])
        .select()
        .single();

      if (error && error.code === 'PGRST204') {
        const { voice_duration, voice_transcription, ...safePayload } = payload;
        const retry = await sb.from('support_messages')
          .insert([safePayload])
          .select()
          .single();
        data = retry.data;
        error = retry.error;
      }

      if (error) {
        console.error("[SupportEngine] Send message error:", error);
        return null;
      }

      // Update ticket last_message
      const displaySnippet = voiceMeta.transcription 
        ? `🎙️ [เสียง] ${voiceMeta.transcription.slice(0, 80)}`
        : (attachments && attachments.length > 0 && (!messageText || messageText.trim() === '')
          ? `📎 [แนบไฟล์ ${attachments.length} รายการ]`
          : messageText.substring(0, 150));

      await sb.from('support_tickets')
        .update({
          last_message: displaySnippet,
          last_message_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', ticketId);

      return data;
    }

    /**
     * ดึงประวัติข้อความของ Ticket
     */
    async fetchTicketMessages(ticketId) {
      const sb = this.getSupabase();
      if (!sb || !ticketId) return [];

      const { data, error } = await sb.from('support_messages')
        .select('*')
        .eq('ticket_id', ticketId)
        .order('created_at', { ascending: true });

      if (error) {
        console.error("[SupportEngine] Fetch messages error:", error);
        return [];
      }
      return data || [];
    }

    /**
     * เปิดฟัง Realtime Message ของ Ticket นั้น ๆ
     */
    subscribeTicketMessages(ticketId, onNewMessage) {
      const sb = this.getSupabase();
      if (!sb || !ticketId) return;
      this.onMessageCallback = onNewMessage;
      if (this.requestedTicketId === ticketId) return;
      this.requestedTicketId = ticketId;
      const generation = ++this.realtimeGeneration;
      this.realtimeQueue = this.realtimeQueue.catch(() => {}).then(async () => {
        await this.removeTicketChannel(sb);
        if (generation !== this.realtimeGeneration) return;
        let ready;
        this.realtimeReady = new Promise(resolve => { ready = resolve; });
        const channel = sb.channel(`ticket_chat_${ticketId}`)
          .on('postgres_changes', {
            event: 'INSERT', schema: 'public', table: 'support_messages',
            filter: `ticket_id=eq.${ticketId}`
          }, payload => {
            if (generation === this.realtimeGeneration && typeof this.onMessageCallback === 'function')
              this.onMessageCallback(payload.new);
          });
        this.realtimeSub = channel;
        this.realtimeTicketId = ticketId;
        channel.subscribe((status, error) => {
          if (status === 'SUBSCRIBED' || status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') ready();
          if (error) console.warn('[SupportEngine] Realtime:', status, error.message);
        });
      }).catch(error => console.warn('[SupportEngine] Realtime setup:', error));
    }

    async removeTicketChannel(sb) {
      const channel = this.realtimeSub;
      if (!channel) return;
      const ready = this.realtimeReady;
      this.realtimeSub = null;
      this.realtimeTicketId = null;
      this.realtimeReady = null;
      // Let an in-flight join settle before removing its channel.
      if (ready) await Promise.race([ready, new Promise(resolve => setTimeout(resolve, 3000))]);
      await sb.removeChannel(channel);
    }

    /**
     * สลับโหมดตั๋วเป็น 'human_requested' หรือ 'human_active' เพื่อเรียกแอดมิน
     */
    async requestHumanSupport(ticketId) {
      const sb = this.getSupabase();
      if (!sb || !ticketId) return false;

      const { error } = await sb.from('support_tickets')
        .update({
          mode: 'human_requested',
          status: 'in_progress',
          updated_at: new Date().toISOString()
        })
        .eq('id', ticketId);

      if (error) {
        console.error("[SupportEngine] Request human support error:", error);
        return false;
      }

      await this.sendMessage(ticketId, 'system', 'ระบบบริการ', '🔔 ผู้ใช้ได้กดขอติดต่อพูดคุยกับเจ้าหน้าที่แล้ว ระบบกำลังแจ้งเตือนแอดมินประจำการ...');
      return true;
    }

    /**
     * ปิด Ticket (Close Ticket) เพื่อให้นักศึกษากลับไปคุยกับ AI
     */
    async closeTicket(ticketId, closedBy = 'user', rating = null) {
      const sb = this.getSupabase();
      if (!sb || !ticketId) return false;

      const { error } = await sb.from('support_tickets')
        .update({
          status: 'closed',
          mode: 'ai',
          closed_by: closedBy,
          rating: rating,
          updated_at: new Date().toISOString()
        })
        .eq('id', ticketId);

      if (error) {
        console.error("[SupportEngine] Close ticket error:", error);
        return false;
      }

      await this.sendMessage(ticketId, 'system', 'ระบบบริการ', `✅ ตั๋วนี้ได้รับการปิดสถานะเรียบร้อยแล้วโดย ${closedBy === 'user' ? 'ผู้ใช้งาน' : 'เจ้าหน้าที่'} ขอขอบคุณที่ใช้บริการครับ`);
      this.currentTicket = null;
      return true;
    }

    /**
     * ดึงประวัติ Ticket ทั้งหมดของผู้ใช้ (ตาม email หรือ studentId)
     */
    async fetchUserTickets(userIdentifier) {
      const sb = this.getSupabase();
      if (!sb || !userIdentifier) return [];

      try {
        const { data, error } = await sb.from('support_tickets')
          .select('*')
          .or(`user_email.eq.${userIdentifier},student_id.eq.${userIdentifier}`)
          .order('created_at', { ascending: false });

        if (error) throw error;
        return data || [];
      } catch (err) {
        console.error("[SupportEngine] fetchUserTickets error:", err);
        return [];
      }
    }

    /**
     * อัปเดตหรือดึงสถานะแอดมินที่พร้อมให้บริการ (Admin Presence)
     */
    async setAdminPresence(adminId, adminName, adminEmail, status = 'available') {
      const sb = this.getSupabase();
      if (!sb || !adminId) return false;

      try {
        const payload = {
          admin_id: String(adminId),
          admin_name: adminName || 'Admin Staff',
          admin_email: adminEmail || '',
          status: status,
          last_heartbeat: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };

        const { error } = await sb.from('admin_presence')
          .upsert([payload], { onConflict: 'admin_id' });

        if (error) throw error;
        return true;
      } catch (err) {
        console.error("[SupportEngine] setAdminPresence error:", err);
        return false;
      }
    }

    /**
     * ดึงจำนวนและรายชื่อแอดมินที่พร้อมให้บริการในปัจจุบัน
     */
    async getActiveAdminsCount() {
      const sb = this.getSupabase();
      if (!sb) return { availableCount: 0, busyCount: 0, totalOnline: 0, admins: [] };

      try {
        // แอดมินที่มี heartbeat ในช่วง 15 นาทีที่ผ่านมา และสถานะไม่เป็น offline
        const threshold = new Date(Date.now() - 15 * 60 * 1000).toISOString();
        const { data, error } = await sb.from('admin_presence')
          .select('*')
          .gt('last_heartbeat', threshold);

        if (error) {
          // หากยังไม่มีตาราง admin_presence ใน Supabase ให้เงียบไว้และ fallback
          if (error.code === '42P01' || error.message?.includes('does not exist') || error.code === 'PGRST116') {
            console.warn("[SupportEngine] admin_presence table not created yet in Supabase.");
          }
          return { availableCount: 0, busyCount: 0, totalOnline: 0, admins: [] };
        }

        const available = (data || []).filter(a => a.status === 'available');
        const busy = (data || []).filter(a => a.status === 'busy');

        return {
          availableCount: available.length,
          busyCount: busy.length,
          totalOnline: available.length + busy.length,
          admins: data || []
        };
      } catch (err) {
        return { availableCount: 0, busyCount: 0, totalOnline: 0, admins: [] };
      }
    }

    /**
     * ฟังการเปลี่ยนแปลงสถานะ Admin Presence แบบ Realtime
     */
    subscribeAdminPresence(onChange) {
      const sb = this.getSupabase();
      if (!sb) return;

      try {
        return sb.channel('admin_presence_channel')
          .on('postgres_changes', {
            event: '*',
            schema: 'public',
            table: 'admin_presence'
          }, async () => {
            const stats = await this.getActiveAdminsCount();
            if (typeof onChange === 'function') onChange(stats);
          })
          .subscribe((status, err) => {
            if (err) console.warn("[SupportEngine] Realtime admin_presence sub note:", err.message);
          });
      } catch(e) {
        console.warn("[SupportEngine] subscribeAdminPresence exception:", e);
      }
    }

    /**
     * บีบอัดไฟล์รูปภาพในเบราว์เซอร์อัตโนมัติก่อนส่ง (HTML5 Canvas Compression)
     */
    async compressImage(file, maxDimension = 1600, quality = 0.82) {
      if (!file || !file.type.startsWith('image/')) return file;
      
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e) => {
          const img = new Image();
          img.src = e.target.result;
          img.onload = () => {
            let width = img.width;
            let height = img.height;

            if (width > maxDimension || height > maxDimension) {
              if (width > height) {
                height = Math.round((height * maxDimension) / width);
                width = maxDimension;
              } else {
                width = Math.round((width * maxDimension) / height);
                height = maxDimension;
              }
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            canvas.toBlob((blob) => {
              if (!blob) {
                resolve(file); // fallback
                return;
              }
              const compressedFile = new File([blob], file.name.replace(/\.[^.]+$/, '.webp'), {
                type: 'image/webp',
                lastModified: Date.now()
              });
              console.log(`[SupportEngine] Image compressed: ${(file.size/1024).toFixed(1)}KB -> ${(compressedFile.size/1024).toFixed(1)}KB`);
              resolve(compressedFile);
            }, 'image/webp', quality);
          };
          img.onerror = () => resolve(file);
        };
        reader.onerror = () => resolve(file);
      });
    }

    /**
     * อัปโหลดไฟล์สื่อ (ภาพ / วิดีโอ / คลิปเสียง) ผ่าน MultiCloudUploader
     * จัดลำดับความสำคัญ: 1. Catbox.moe -> 2. ImgBB -> 3. Cloudinary (ท้ายสุด)
     */
    async uploadMediaAttachment(file, onProgress, provider = 'auto') {
      if (!window.MultiCloudUploader) {
        throw new Error("MultiCloudUploader script is not loaded.");
      }

      let fileToUpload = file;
      // Auto compress if image
      if (file.type && file.type.startsWith('image/')) {
        fileToUpload = await this.compressImage(file);
      }

      const result = await window.MultiCloudUploader.upload(fileToUpload, {
        preferredProvider: provider === 'auto' ? 'imgbb' : provider,
        priorityProviders: provider === 'auto' ? ['imgbb', 'cloudinary', 'catbox'] : [provider],
        strictProvider: provider !== 'auto',
        onProgress: (percent) => {
          if (typeof onProgress === 'function') onProgress(percent);
        }
      });
      return {
        url: result.directUrl || result.url,
        name: file.name,
        size: fileToUpload.size,
        type: fileToUpload.type,
        provider: result.provider
      };
    }

    unsubscribe() {
      ++this.realtimeGeneration;
      this.requestedTicketId = null;
      this.onMessageCallback = null;
      const sb = this.getSupabase();
      if (sb) this.realtimeQueue = this.realtimeQueue.catch(() => {})
        .then(() => this.removeTicketChannel(sb))
        .catch(error => console.warn('[SupportEngine] Realtime cleanup:', error));
    }
  }

  // Export to global window object
  window.ComedSupportEngine = new ComedSupportEngine();

})(window);
