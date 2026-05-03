import { Link } from 'react-router'
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react'

const productLinks = [
  '智能选址',
  '经营诊断',
  '货架分析',
  '选品优化',
  '客群分析',
  '合同审核',
  '诊断报告',
  '知识库',
]

const resourceLinks = ['帮助中心', 'API文档', '系统状态']

const contactInfo = [
  { icon: <Mail className="w-3.5 h-3.5" />, text: 'support@dianzhi.ai' },
  { icon: <Phone className="w-3.5 h-3.5" />, text: '400-888-9999' },
  { icon: <MapPin className="w-3.5 h-3.5" />, text: '北京市朝阳区望京SOHO' },
]

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0f] border-t border-white/[0.04] py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#FFB800] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#0D0D12]" />
              </div>
              <span className="text-lg font-bold text-bone font-display">AI店铺诊断</span>
            </div>
            <p className="text-sm text-fog leading-relaxed mb-4">
              AI驱动的线下门店智能诊断系统
              <br />
              让每一位店主都能获得专业级运营指导
            </p>
            <div className="flex items-center gap-3">
              {['微信', '微博', '抖音'].map((social) => (
                <span
                  key={social}
                  className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center text-fog hover:text-amber-accent hover:bg-white/[0.08] transition-all cursor-pointer text-xs"
                >
                  {social[0]}
                </span>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-bone mb-4">产品功能</h4>
            <ul className="space-y-2.5">
              {productLinks.map((item) => (
                <li key={item}>
                  <span className="text-sm text-fog hover:text-amber-accent transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-bone mb-4">帮助资源</h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((item) => (
                <li key={item}>
                  <span className="text-sm text-fog hover:text-amber-accent transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-bone mb-4">联系我们</h4>
            <ul className="space-y-3">
              {contactInfo.map((item) => (
                <li key={item.text} className="flex items-center gap-2 text-sm text-fog">
                  {item.icon}
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-fog">
            © 2025 AI店铺诊断. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['隐私政策', '服务条款', 'ICP备案'].map((item) => (
              <span
                key={item}
                className="text-xs text-fog hover:text-cloud transition-colors cursor-pointer"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
