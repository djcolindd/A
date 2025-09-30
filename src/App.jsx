import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { 
  Phone, 
  Mail, 
  Globe, 
  Instagram, 
  Music, 
  Headphones, 
  Mic, 
  Play,
  MapPin,
  Calendar,
  Award,
  Users,
  ExternalLink,
  Download,
  Share2,
  Heart,
  Star
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('singer')
  const [isPlaying, setIsPlaying] = useState(false)
  const [likedTracks, setLikedTracks] = useState(new Set())
  const [skillsAnimated, setSkillsAnimated] = useState(false)

  // 技能條動畫效果
  useEffect(() => {
    const timer = setTimeout(() => setSkillsAnimated(true), 500)
    return () => clearTimeout(timer)
  }, [activeTab])

  const toggleLike = (trackId) => {
    const newLiked = new Set(likedTracks)
    if (newLiked.has(trackId)) {
      newLiked.delete(trackId)
    } else {
      newLiked.add(trackId)
    }
    setLikedTracks(newLiked)
  }

  // 示範數據 - 歌手
  const singerData = {
    name: "艾莉亞 Aria",
    title: "流行歌手 | 詞曲創作人",
    bio: "擁有獨特嗓音的新生代流行歌手，擅長將情感融入旋律，創作深受年輕世代喜愛的音樂作品。曾獲得多項音樂獎項，致力於推廣華語流行音樂的國際化發展。",
    contact: {
      phone: "+886 912 345 678",
      email: "aria@musicagency.com",
      website: "www.aria-music.com",
      location: "台北市, 台灣"
    },
    social: {
      instagram: "@aria_official",
      youtube: "AriaMusic",
      spotify: "Aria"
    },
    skills: [
      { name: "聲樂演唱", level: 95 },
      { name: "詞曲創作", level: 88 },
      { name: "鋼琴演奏", level: 82 },
      { name: "舞台表演", level: 90 }
    ],
    experience: [
      {
        year: "2023-現在",
        title: "簽約歌手",
        company: "星光音樂",
        description: "發行個人專輯《夢想起飛》，全台巡演20場，累計觀眾超過5萬人次"
      },
      {
        year: "2022",
        title: "獨立音樂人",
        company: "自由創作",
        description: "發行首張EP《初心》，在各大串流平台累計播放量超過100萬次"
      }
    ],
    achievements: [
      "2023年度最佳新人獎",
      "金曲獎最佳作詞人入圍",
      "YouTube音樂頻道訂閱數破10萬"
    ]
  }

  // 示範數據 - DJ
  const djData = {
    name: "DJ NOVA",
    title: "電子音樂DJ | 音樂製作人",
    bio: "專精於House、Techno和Progressive等電子音樂風格的專業DJ，活躍於亞洲各大音樂節和夜店場景。擁有超過8年的現場演出經驗，以創新的混音技巧和獨特的音樂選擇著稱。",
    contact: {
      phone: "+886 987 654 321",
      email: "djnova@beatagency.com",
      website: "www.djnova.com",
      location: "台北市, 台灣"
    },
    social: {
      instagram: "@djnova_official",
      soundcloud: "DJ-NOVA",
      mixcloud: "DJNOVA"
    },
    skills: [
      { name: "現場混音", level: 98 },
      { name: "音樂製作", level: 85 },
      { name: "設備操作", level: 92 },
      { name: "群眾互動", level: 88 }
    ],
    experience: [
      {
        year: "2023-現在",
        title: "駐場DJ",
        company: "OMNI夜店",
        description: "每週固定演出，負責週末黃金時段，平均每場觀眾500+人次"
      },
      {
        year: "2021-2023",
        title: "音樂節DJ",
        company: "各大音樂節",
        description: "參與Ultra Taiwan、S2O等知名電音節演出，累計演出場次超過50場"
      }
    ],
    achievements: [
      "DJ Mag亞洲百大DJ排名第45位",
      "Ultra Taiwan 2023主舞台演出",
      "SoundCloud粉絲數突破5萬"
    ]
  }

  const currentData = activeTab === 'singer' ? singerData : djData

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* 切換按鈕 */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <Button
          variant={activeTab === 'singer' ? 'default' : 'outline'}
          onClick={() => setActiveTab('singer')}
          className="flex items-center gap-2"
        >
          <Mic className="w-4 h-4" />
          歌手模板
        </Button>
        <Button
          variant={activeTab === 'dj' ? 'default' : 'outline'}
          onClick={() => setActiveTab('dj')}
          className="flex items-center gap-2"
        >
          <Headphones className="w-4 h-4" />
          DJ模板
        </Button>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* 左側欄 - 個人資訊 */}
          <div className="lg:col-span-1">
            <Card className="bg-gradient-to-b from-slate-800 to-slate-900 text-white border-0 shadow-2xl">
              <CardContent className="p-8">
                
                {/* 頭像 */}
                <div className="text-center mb-8">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-1">
                    <div className="w-full h-full rounded-full bg-slate-700 flex items-center justify-center">
                      {activeTab === 'singer' ? 
                        <Mic className="w-12 h-12 text-white" /> : 
                        <Headphones className="w-12 h-12 text-white" />
                      }
                    </div>
                  </div>
                  <h1 className="text-2xl font-bold mb-2">{currentData.name}</h1>
                  <p className="text-slate-300 text-sm">{currentData.title}</p>
                </div>

                {/* 聯絡資訊 */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    聯絡資訊
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span>{currentData.contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-slate-400" />
                      <span>{currentData.contact.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-slate-400" />
                      <span>{currentData.contact.website}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span>{currentData.contact.location}</span>
                    </div>
                  </div>
                </div>

                {/* 社群媒體 */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Instagram className="w-4 h-4" />
                    社群媒體
                  </h3>
                  <div className="space-y-2 text-sm">
                    {Object.entries(currentData.social).map(([platform, handle]) => (
                      <div key={platform} className="flex items-center justify-between">
                        <span className="capitalize text-slate-300">{platform}</span>
                        <span className="text-purple-300">{handle}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 技能 */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Music className="w-4 h-4" />
                    專業技能
                  </h3>
                  <div className="space-y-4">
                    {currentData.skills.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">{skill.name}</span>
                          <span className="text-sm text-slate-300">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: skillsAnimated ? `${skill.level}%` : '0%' }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </CardContent>
            </Card>
          </div>

          {/* 右側欄 - 主要內容 */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 個人簡介 */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-slate-800">關於我</h2>
                <p className="text-slate-600 leading-relaxed">{currentData.bio}</p>
              </CardContent>
            </Card>

            {/* 專業經歷 */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
                  <Calendar className="w-6 h-6" />
                  專業經歷
                </h2>
                <div className="space-y-6">
                  {currentData.experience.map((exp, index) => (
                    <div key={index} className="relative pl-8 border-l-2 border-purple-200">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-purple-500 rounded-full"></div>
                      <div className="mb-2">
                        <Badge variant="secondary" className="mb-2">{exp.year}</Badge>
                        <h3 className="text-lg font-semibold text-slate-800">{exp.title}</h3>
                        <p className="text-purple-600 font-medium">{exp.company}</p>
                      </div>
                      <p className="text-slate-600">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 成就與獎項 */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  成就與獎項
                </h2>
                <div className="grid gap-4">
                  {currentData.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                      <Award className="w-5 h-5 text-purple-500" />
                      <span className="text-slate-700">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 作品展示 */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <Play className="w-6 h-6" />
                    代表作品
                  </h2>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      下載作品集
                    </Button>
                    <Button size="sm" variant="outline" className="flex items-center gap-2">
                      <Share2 className="w-4 h-4" />
                      分享
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="group relative bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                            <Music className="w-6 h-6 text-white" />
                          </div>
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Play className="w-3 h-3 text-white" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-800">作品 #{item}</h4>
                          <p className="text-sm text-slate-600">2023年發行</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-xs text-slate-500">4.8 評分</span>
                            <span className="text-xs text-slate-500">• 10萬+ 播放</span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => toggleLike(item)}
                            className={likedTracks.has(item) ? 'text-red-500' : ''}
                          >
                            <Heart className={`w-4 h-4 ${likedTracks.has(item) ? 'fill-current' : ''}`} />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* 頁腳 */}
        <footer className="mt-12 text-center">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  {activeTab === 'singer' ? 
                    <Mic className="w-5 h-5 text-white" /> : 
                    <Headphones className="w-5 h-5 text-white" />
                  }
                </div>
                <div className="text-left">
                  <p className="font-semibold text-slate-800">{currentData.name}</p>
                  <p className="text-sm text-slate-600">專業藝人履歷</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  下載PDF
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Share2 className="w-4 h-4" />
                  分享履歷
                </Button>
              </div>
            </div>
          </div>
          <p className="text-sm text-slate-500">
            © 2024 {currentData.name} | 由 Manus AI 設計製作
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
