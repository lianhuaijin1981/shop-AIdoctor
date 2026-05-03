import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router'
import {
  Store,
  Sparkles,
  TrendingUp,
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  Zap,
  AlertCircle,
  Gift,
  MessageCircle,
  MessageSquare,
  Smartphone,
  ExternalLink,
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

export default function LoginPage() {
  const navigate = useNavigate()
  const { login, enableGuest, isLoading, isLoggedIn, isGuest } = useAuthStore()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loginError, setLoginError] = useState('')

  // Social login dialog state
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState<'wechat' | 'qq' | ''>('')

  // Phone login state
  const [showPhoneLogin, setShowPhoneLogin] = useState(false)
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [countdown, setCountdown] = useState(0)

  // If already logged in or guest, go to dashboard
  useEffect(() => {
    if (isLoggedIn || isGuest) {
      navigate('/app', { replace: true })
    }
  }, [isLoggedIn, isGuest, navigate])

  // Countdown timer for phone verification
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const validate = (): boolean => {
    const errs: Record<string, string> = {}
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
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    if (!validate()) return
    try {
      await login(email, password)
      if (remember) {
        localStorage.setItem('login-remember', email)
      } else {
        localStorage.removeItem('login-remember')
      }
      navigate('/app', { replace: true })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : '登录失败，请重试'
      setLoginError(message)
    }
  }

  const handleGuest = () => {
    enableGuest()
    navigate('/app', { replace: true })
  }

  const openSocialDialog = (type: 'wechat' | 'qq') => {
    setDialogType(type)
    setDialogOpen(true)
  }

  const handleSendCode = () => {
    if (!phone.trim()) return
    setCountdown(60)
  }

  // Pre-fill remembered email
  useEffect(() => {
    const remembered = localStorage.getItem('login-remember')
    if (remembered) {
      setEmail(remembered)
      setRemember(true)
    }
  }, [])

  const features = [
    { icon: Sparkles, text: 'AI 驱动的智能选址评估' },
    { icon: TrendingUp, text: '全方位经营健康诊断' },
    { icon: Shield, text: '合同风险自动识别' },
    { icon: Zap, text: '货架陈列优化建议' },
  ]

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-slate-950">
      {/* Left: Branding — stacked on mobile, side-by-side on desktop */}
      <div className="w-full md:w-1/2 lg:w-1/2 xl:w-[55%] relative flex-col justify-between p-6 md:p-12 overflow-hidden flex">
        <div
          className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-950"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/80 via-transparent to-amber-900/10" aria-hidden="true" />

        {/* Decorative circles */}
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
            数据驱动决策
            <br />
            <span className="text-amber-400">让店铺更智能</span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-md leading-relaxed">
            融合 AI 大模型与行业大数据，为零售店主提供选址、经营诊断、货架优化等一站式智能分析服务。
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

      {/* Right: Login Form */}
      <div className="flex-1 flex items-start md:items-center justify-center p-4 sm:p-6 md:p-8 overflow-auto">
        <div className="w-full max-w-md">
          {/* Mobile logo — shown only on very small screens when brand section is visible */}
          <div className="flex md:hidden items-center gap-3 mb-6 justify-center">
            <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center">
              <Store className="w-4 h-4 text-slate-950" />
            </div>
            <span className="text-lg font-bold text-slate-100">AI店铺智能诊断系统</span>
          </div>

          <Card className="border-slate-800 bg-slate-900/50 shadow-xl">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-xl text-slate-100 text-center">欢迎回来</CardTitle>
              <CardDescription className="text-center text-slate-500">
                登录您的账号以继续使用
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {loginError && (
                <div className="flex items-center gap-2 rounded-md bg-rose-500/10 border border-rose-500/20 px-3 py-2 text-sm text-rose-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {loginError}
                </div>
              )}

              {/* Social login buttons */}
              <div className="space-y-3">
                <p className="text-sm text-slate-400 text-center">快捷登录</p>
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
                    onClick={() => setShowPhoneLogin(!showPhoneLogin)}
                    className="flex flex-col items-center gap-1.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20 transition-transform group-active:scale-95">
                      <Smartphone className="w-6 h-6 text-slate-950" />
                    </div>
                    <span className="text-xs text-slate-400">手机</span>
                  </button>
                </div>
              </div>

              {/* Phone login form */}
              {showPhoneLogin && (
                <div className="space-y-3 rounded-lg bg-slate-800/50 p-3 border border-slate-800">
                  <div className="flex gap-2">
                    <Input
                      type="tel"
                      placeholder="请输入手机号"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-1 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500 focus-visible:ring-amber-500/20"
                    />
                    <Button
                      type="button"
                      disabled={countdown > 0}
                      onClick={handleSendCode}
                      className="shrink-0 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3 h-10"
                    >
                      {countdown > 0 ? `${countdown}秒后重试` : '获取验证码'}
                    </Button>
                  </div>
                  <Input
                    type="text"
                    placeholder="请输入验证码"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500 focus-visible:ring-amber-500/20"
                  />
                  <p className="text-xs text-slate-500">
                    短信验证码服务需要接入阿里云/腾讯云短信平台
                  </p>
                </div>
              )}

              {/* Gift Banner */}
              <div className="flex items-center gap-2 rounded-md bg-amber-500/10 border border-amber-500/20 px-3 py-2.5">
                <div className="w-7 h-7 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                  <Gift className="w-4 h-4 text-amber-400" />
                </div>
                <p className="text-sm text-amber-300">
                  登录即享AI诊断服务，新用户注册送100积分
                </p>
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
                  <Label htmlFor="email" className="text-slate-300">
                    邮箱地址
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
                      }}
                      className={cn(
                        'pl-10 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500 focus-visible:ring-amber-500/20',
                        errors.email && 'border-rose-500 focus-visible:border-rose-500'
                      )}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-rose-400">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-300">
                    密码
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="至少6位字符"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
                      }}
                      className={cn(
                        'pl-10 pr-10 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500 focus-visible:ring-amber-500/20',
                        errors.password && 'border-rose-500 focus-visible:border-rose-500'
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

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember"
                      checked={remember}
                      onCheckedChange={(checked) => setRemember(checked === true)}
                      className="border-slate-600 data-[state=checked]:bg-amber-500 data-[state=checked]:border-amber-500"
                    />
                    <Label htmlFor="remember" className="text-sm text-slate-400 cursor-pointer">
                      记住我
                    </Label>
                  </div>
                  <button type="button" className="text-sm text-amber-400 hover:text-amber-300 transition-colors">
                    忘记密码？
                  </button>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold h-10"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                      登录中...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <LogIn className="w-4 h-4" />
                      登录
                    </span>
                  )}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full bg-slate-800" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-slate-900 px-2 text-slate-500">或</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={handleGuest}
                className="w-full border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-slate-100 h-10"
              >
                <Zap className="w-4 h-4 mr-2" />
                游客试用
              </Button>

              <p className="text-center text-sm text-slate-500">
                还没有账号？
                <Link
                  to="/register"
                  className="text-amber-400 hover:text-amber-300 font-medium ml-1 inline-flex items-center gap-1 transition-colors"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  立即注册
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
