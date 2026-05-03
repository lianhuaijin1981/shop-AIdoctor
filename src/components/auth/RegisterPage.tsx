import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  Store,
  Sparkles,
  TrendingUp,
  Shield,
  Zap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  UserCheck,
  AlertCircle,
  ArrowLeft,
  MessageCircle,
  MessageSquare,
  Smartphone,
  ExternalLink,
  Gift,
  Users,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Checkbox } from '../ui/checkbox'
import { Label } from '../ui/label'
import { Separator } from '../ui/separator'
import { useAuthStore } from '../../stores/useAuthStore'
import { cn } from '../../lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register, isLoading, isLoggedIn, isGuest } = useAuthStore()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [registerError, setRegisterError] = useState('')

  // Social login dialog state
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState<'wechat' | 'qq' | ''>('')

  // If already logged in or guest, go to dashboard
  useEffect(() => {
    if (isLoggedIn || isGuest) {
      navigate('/app', { replace: true })
    }
  }, [isLoggedIn, isGuest, navigate])

  const validate = (): boolean => {
    const errs: Record<string, string> = {}
    if (!name.trim()) {
      errs.name = '请输入姓名'
    }
    if (!email.trim()) {
      errs.email = '请输入邮箱地址'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = '邮箱格式不正确'
    }
    if (!password) {
      errs.password = '请输入密码'
    } else if (password.length < 6) {
      errs.password = '密码至少6位字符'
    }
    if (!confirmPassword) {
      errs.confirmPassword = '请确认密码'
    } else if (confirmPassword !== password) {
      errs.confirmPassword = '两次输入的密码不一致'
    }
    if (phone && !/^1[3-9]\d{9}$/.test(phone)) {
      errs.phone = '手机号格式不正确'
    }
    if (!agreed) {
      errs.agreed = '请同意用户协议和隐私政策'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setRegisterError('')
    if (!validate()) return
    try {
      await register(name, email, password, phone || undefined)
      navigate('/app', { replace: true })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : '注册失败，请重试'
      setRegisterError(message)
    }
  }

  const openSocialDialog = (type: 'wechat' | 'qq') => {
    setDialogType(type)
    setDialogOpen(true)
  }

  const features = [
    { icon: Sparkles, text: 'AI 驱动的智能选址评估' },
    { icon: TrendingUp, text: '全方位经营健康诊断' },
    { icon: Shield, text: '合同风险自动识别' },
    { icon: Zap, text: '货架陈列优化建议' },
  ]

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-slate-950">
      {/* Left: Branding */}
      <div className="w-full md:w-1/2 lg:w-1/2 xl:w-[55%] relative flex-col justify-between p-6 md:p-12 overflow-hidden flex">
        <div
          className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-950"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/80 via-transparent to-amber-900/10" aria-hidden="true" />

        <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-amber-500/5 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-amber-600/5 blur-3xl" aria-hidden="true" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center">
              <Store className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-xl font-bold text-slate-100">AI店铺智能诊断系统</span>
          </div>

          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-slate-100 leading-tight mb-4 md:mb-6">
            开启智能经营
            <br />
            <span className="text-amber-400">从这里开始</span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-md leading-relaxed">
            注册即可免费体验 AI 店铺诊断功能，包括选址评估、经营分析、货架优化等专业服务。
          </p>
        </div>

        <div className="relative z-10 space-y-3 md:space-y-4 mt-6 md:mt-0">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-3 text-slate-300">
              <div className="w-8 h-8 rounded-md bg-amber-500/10 flex items-center justify-center">
                <f.icon className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-sm">{f.text}</span>
            </div>
          ))}
        </div>

        <div className="relative z-10 text-xs text-slate-600 mt-6 md:mt-0">
          &copy; {new Date().getFullYear()} AI店铺智能诊断系统. 保留所有权利.
        </div>
      </div>

      {/* Right: Register Form */}
      <div className="flex-1 flex items-start md:items-center justify-center p-4 sm:p-6 md:p-8 overflow-auto">
        <div className="w-full max-w-md py-2 md:py-4">
          {/* Mobile logo */}
          <div className="flex md:hidden items-center gap-3 mb-6 justify-center">
            <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center">
              <Store className="w-4 h-4 text-slate-950" />
            </div>
            <span className="text-lg font-bold text-slate-100">AI店铺智能诊断系统</span>
          </div>

          <Card className="border-slate-800 bg-slate-900/50 shadow-xl">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-xl text-slate-100 text-center">创建新账号</CardTitle>
              <CardDescription className="text-center text-slate-500">
                填写以下信息完成注册
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {registerError && (
                <div className="flex items-center gap-2 rounded-md bg-rose-500/10 border border-rose-500/20 px-3 py-2 text-sm text-rose-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {registerError}
                </div>
              )}

              {/* Social login buttons */}
              <div className="space-y-3">
                <p className="text-sm text-slate-400 text-center">使用以下方式快速注册</p>
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => openSocialDialog('wechat')}
                    className="flex flex-col items-center gap-1.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#07C160] flex items-center justify-center shadow-lg shadow-[#07C160]/20 transition-transform group-active:scale-95">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs text-slate-400">微信</span>
                  </button>
                  <button
                    onClick={() => openSocialDialog('qq')}
                    className="flex flex-col items-center gap-1.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#12B7F5] flex items-center justify-center shadow-lg shadow-[#12B7F5]/20 transition-transform group-active:scale-95">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs text-slate-400">QQ</span>
                  </button>
                  <button
                    onClick={() => navigate('/login')}
                    className="flex flex-col items-center gap-1.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20 transition-transform group-active:scale-95">
                      <Smartphone className="w-6 h-6 text-slate-950" />
                    </div>
                    <span className="text-xs text-slate-400">手机</span>
                  </button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full bg-slate-800" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-slate-900 px-2 text-slate-500">或</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-name" className="text-slate-300">
                    姓名 <span className="text-rose-400">*</span>
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="reg-name"
                      placeholder="请输入您的姓名"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }))
                      }}
                      className={cn(
                        'pl-10 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500 focus-visible:ring-amber-500/20',
                        errors.name && 'border-rose-500'
                      )}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reg-email" className="text-slate-300">
                    邮箱地址 <span className="text-rose-400">*</span>
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="reg-email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
                      }}
                      className={cn(
                        'pl-10 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500 focus-visible:ring-amber-500/20',
                        errors.email && 'border-rose-500'
                      )}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-rose-400">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reg-password" className="text-slate-300">
                    密码 <span className="text-rose-400">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="至少6位字符"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
                      }}
                      className={cn(
                        'pl-10 pr-10 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500 focus-visible:ring-amber-500/20',
                        errors.password && 'border-rose-500'
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-rose-400">{errors.password}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reg-confirm" className="text-slate-300">
                    确认密码 <span className="text-rose-400">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="reg-confirm"
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="再次输入密码"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value)
                        if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: '' }))
                      }}
                      className={cn(
                        'pl-10 pr-10 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500 focus-visible:ring-amber-500/20',
                        errors.confirmPassword && 'border-rose-500'
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-xs text-rose-400">{errors.confirmPassword}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reg-phone" className="text-slate-300">
                    手机号 <span className="text-slate-500">(选填)</span>
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="reg-phone"
                      type="tel"
                      placeholder="11位手机号"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value)
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }))
                      }}
                      className={cn(
                        'pl-10 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500 focus-visible:ring-amber-500/20',
                        errors.phone && 'border-rose-500'
                      )}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-rose-400">{errors.phone}</p>}
                </div>

                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="agreement"
                      checked={agreed}
                      onCheckedChange={(checked) => {
                        setAgreed(checked === true)
                        if (errors.agreed) setErrors((prev) => ({ ...prev, agreed: '' }))
                      }}
                      className={cn(
                        'mt-0.5 border-slate-600 data-[state=checked]:bg-amber-500 data-[state=checked]:border-amber-500',
                        errors.agreed && 'border-rose-500'
                      )}
                    />
                    <Label htmlFor="agreement" className="text-sm text-slate-400 leading-relaxed cursor-pointer">
                      我已阅读并同意
                      <button type="button" className="text-amber-400 hover:text-amber-300 mx-1">
                        用户协议
                      </button>
                      和
                      <button type="button" className="text-amber-400 hover:text-amber-300 mx-1">
                        隐私政策
                      </button>
                    </Label>
                  </div>
                  {errors.agreed && <p className="text-xs text-rose-400">{errors.agreed}</p>}
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold h-10"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                      注册中...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4" />
                      注册
                    </span>
                  )}
                </Button>
              </form>

              <Separator className="bg-slate-800" />

              {/* Referral & bonus banner */}
              <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-3 space-y-2">
                <div className="flex items-center gap-2 text-sm text-amber-400">
                  <Gift className="w-4 h-4" />
                  <span className="font-medium">注册即送 100 积分</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Users className="w-3.5 h-3.5" />
                  <span>邀请好友注册，各得 20 积分</span>
                </div>
              </div>

              <p className="text-center text-sm text-slate-500">
                已有账号？
                <Link
                  to="/login"
                  className="text-amber-400 hover:text-amber-300 font-medium ml-1 inline-flex items-center gap-1 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  立即登录
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Social Login Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-slate-100 flex items-center gap-2">
              {dialogType === 'wechat' ? (
                <>
                  <MessageCircle className="w-5 h-5 text-[#07C160]" />
                  微信登录
                </>
              ) : dialogType === 'qq' ? (
                <>
                  <MessageSquare className="w-5 h-5 text-[#12B7F5]" />
                  QQ登录
                </>
              ) : null}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {dialogType === 'wechat'
                ? '微信登录需要接入微信开放平台'
                : dialogType === 'qq'
                ? 'QQ登录需要接入QQ互联开放平台'
                : ''}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-sm text-slate-300">
            {dialogType === 'wechat' ? (
              <>
                <p>1. 申请微信开放平台 AppID</p>
                <p>2. 搭建 OAuth 回调服务器</p>
                <p>3. 配置授权回调域名</p>
              </>
            ) : dialogType === 'qq' ? (
              <>
                <p>1. 申请 QQ 互联开放平台 AppID</p>
                <p>2. 配置网站回调地址</p>
                <p>3. 接入 QQ 登录 SDK</p>
              </>
            ) : null}
            <p className="text-slate-500 text-xs">
              当前为前端演示版本，实际部署后可启用。
            </p>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              关闭
            </Button>
            <Button
              onClick={() => {
                const url = dialogType === 'wechat' ? 'https://open.weixin.qq.com/' : 'https://connect.qq.com/'
                window.open(url, '_blank')
              }}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950"
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              前往开放平台
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
