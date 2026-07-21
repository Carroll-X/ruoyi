import Login from '@/views/login.vue'
import { shallowMount, createLocalVue } from '@vue/test-utils'
import Vuex from 'vuex'
import ElementUI from 'element-ui'
import router from '@/router'

const localVue = createLocalVue()
localVue.use(Vuex)
localVue.use(ElementUI)

describe('Login Component', () => {
  let store
  let wrapper

  beforeEach(() => {
    store = new Vuex.Store({
      modules: {
        user: {
          state: {
            token: '',
            id: '',
            name: '',
            nickName: '',
            avatar: '',
            roles: [],
            permissions: []
          },
          mutations: {
            SET_TOKEN: (state, token) => {
              state.token = token
            },
            SET_EXPIRES_IN: (state, time) => {
              state.expires_in = time
            }
          },
          actions: {
            Login: jest.fn().mockResolvedValue()
          }
        },
        lock: {
          actions: {
            unlockScreen: jest.fn()
          }
        }
      }
    })

    wrapper = shallowMount(Login, {
      localVue,
      store,
      router,
      mocks: {
        $route: { query: {} },
        $router: { push: jest.fn() }
      }
    })
  })

  describe('组件结构', () => {
    it('应该渲染登录表单', () => {
      expect(wrapper.find('.login-form').exists()).toBe(true)
    })

    it('应该包含用户名输入框', () => {
      expect(wrapper.find('el-input').at(0).exists()).toBe(true)
    })

    it('应该包含密码输入框', () => {
      expect(wrapper.find('el-input').at(1).exists()).toBe(true)
    })

    it('应该包含登录按钮', () => {
      expect(wrapper.find('el-button').exists()).toBe(true)
    })

    it('应该显示标题', () => {
      expect(wrapper.find('.title').exists()).toBe(true)
    })
  })

  describe('数据验证', () => {
    it('用户名必填验证', () => {
      const form = wrapper.vm.$refs.loginForm
      const rules = wrapper.vm.loginRules

      expect(rules.username).toBeDefined()
      expect(rules.username[0].required).toBe(true)
      expect(rules.username[0].message).toBe('请输入您的账号')
    })

    it('密码必填验证', () => {
      const rules = wrapper.vm.loginRules

      expect(rules.password).toBeDefined()
      expect(rules.password[0].required).toBe(true)
      expect(rules.password[0].message).toBe('请输入您的密码')
    })

    it('验证码验证规则为空数组', () => {
      const rules = wrapper.vm.loginRules

      expect(rules.code).toBeDefined()
      expect(rules.code.length).toBe(0)
    })

    it('表单验证失败时不调用登录接口', async () => {
      wrapper.vm.loginForm.username = ''
      wrapper.vm.loginForm.password = ''

      await wrapper.vm.handleLogin()

      expect(wrapper.vm.$store.dispatch).not.toHaveBeenCalledWith('Login', expect.any(Object))
    })
  })

  describe('登录逻辑', () => {
    it('应该正确构建登录数据', async () => {
      wrapper.vm.loginForm.username = 'admin'
      wrapper.vm.loginForm.password = 'admin123'
      wrapper.vm.loginForm.code = ''
      wrapper.vm.loginForm.uuid = 'test-uuid'

      await wrapper.vm.handleLogin()

      expect(wrapper.vm.$store.dispatch).toHaveBeenCalledWith('Login', {
        username: 'admin',
        password: 'admin123',
        code: '',
        uuid: 'test-uuid'
      })
    })

    it('登录成功后应该跳转到首页', async () => {
      wrapper.vm.loginForm.username = 'admin'
      wrapper.vm.loginForm.password = 'admin123'

      await wrapper.vm.handleLogin()

      expect(wrapper.vm.$router.push).toHaveBeenCalledWith({ path: '/' })
    })

    it('登录失败时应该停止加载状态', async () => {
      const error = new Error('登录失败')
      store.dispatch = jest.fn().mockRejectedValue(error)

      wrapper.vm.loginForm.username = 'admin'
      wrapper.vm.loginForm.password = 'admin123'

      await wrapper.vm.handleLogin().catch(() => {})

      expect(wrapper.vm.loading).toBe(false)
    })
  })

  describe('验证码逻辑', () => {
    it('应该根据captchaEnabled显示/隐藏验证码', () => {
      wrapper.vm.captchaEnabled = true
      expect(wrapper.find('el-form-item').at(2).exists()).toBe(true)

      wrapper.vm.captchaEnabled = false
      expect(wrapper.find('el-form-item').at(2).exists()).toBe(false)
    })

    it('登录失败时应该刷新验证码', async () => {
      const error = new Error('登录失败')
      store.dispatch = jest.fn().mockRejectedValue(error)
      const getCodeSpy = jest.spyOn(wrapper.vm, 'getCode')

      wrapper.vm.captchaEnabled = true
      wrapper.vm.loginForm.username = 'admin'
      wrapper.vm.loginForm.password = 'admin123'

      await wrapper.vm.handleLogin().catch(() => {})

      expect(getCodeSpy).toHaveBeenCalled()
    })
  })

  describe('记住密码', () => {
    it('记住密码为true时应该设置Cookie', async () => {
      const setSpy = jest.spyOn(wrapper.vm.$cookies, 'set')

      wrapper.vm.loginForm.username = 'admin'
      wrapper.vm.loginForm.password = 'admin123'
      wrapper.vm.loginForm.rememberMe = true

      await wrapper.vm.handleLogin()

      expect(setSpy).toHaveBeenCalledWith('username', 'admin', expect.any(Object))
      expect(setSpy).toHaveBeenCalledWith('password', expect.any(String), expect.any(Object))
      expect(setSpy).toHaveBeenCalledWith('rememberMe', true, expect.any(Object))
    })

    it('记住密码为false时应该清除Cookie', async () => {
      const removeSpy = jest.spyOn(wrapper.vm.$cookies, 'remove')

      wrapper.vm.loginForm.username = 'admin'
      wrapper.vm.loginForm.password = 'admin123'
      wrapper.vm.loginForm.rememberMe = false

      await wrapper.vm.handleLogin()

      expect(removeSpy).toHaveBeenCalledWith('username')
      expect(removeSpy).toHaveBeenCalledWith('password')
      expect(removeSpy).toHaveBeenCalledWith('rememberMe')
    })
  })

  describe('生命周期', () => {
    it('组件创建时应该获取验证码', () => {
      const getCodeSpy = jest.spyOn(wrapper.vm, 'getCode')
      wrapper.vm.created()

      expect(getCodeSpy).toHaveBeenCalled()
    })

    it('组件创建时应该获取Cookie', () => {
      const getCookieSpy = jest.spyOn(wrapper.vm, 'getCookie')
      wrapper.vm.created()

      expect(getCookieSpy).toHaveBeenCalled()
    })
  })

  describe('响应式数据', () => {
    it('应该正确初始化loginForm', () => {
      expect(wrapper.vm.loginForm.username).toBe('admin')
      expect(wrapper.vm.loginForm.password).toBe('admin123')
      expect(wrapper.vm.loginForm.code).toBe('')
      expect(wrapper.vm.loginForm.uuid).toBe('')
      expect(wrapper.vm.loginForm.rememberMe).toBe(false)
    })

    it('应该正确初始化loading状态', () => {
      expect(wrapper.vm.loading).toBe(false)
    })

    it('应该正确初始化captchaEnabled', () => {
      expect(wrapper.vm.captchaEnabled).toBe(true)
    })
  })

  describe('规范合规性', () => {
    it('应该符合Vue组件结构规范', () => {
      expect(wrapper.vm.$options.name).toBe('Login')
      expect(wrapper.vm.$options.data).toBeDefined()
      expect(wrapper.vm.$options.methods).toBeDefined()
    })

    it('应该符合命名规范', () => {
      expect(typeof wrapper.vm.handleLogin).toBe('function')
      expect(typeof wrapper.vm.getCode).toBe('function')
      expect(typeof wrapper.vm.getCookie).toBe('function')
    })

    it('应该符合错误处理规范', async () => {
      const error = new Error('登录失败')
      store.dispatch = jest.fn().mockRejectedValue(error)

      wrapper.vm.loginForm.username = 'admin'
      wrapper.vm.loginForm.password = 'admin123'

      await expect(wrapper.vm.handleLogin()).rejects.toThrow(error)
    })
  })
})