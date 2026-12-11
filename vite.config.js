import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // 환경변수가 빠진 채로 배포되지 않도록 빌드 단계에서 바로 멈춘다.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  for (const name of ['VITE_SUPABASE_URL', 'VITE_SUPABASE_PUBLISHABLE_KEY']) {
    if (!env[name]) throw new Error(`환경변수 ${name} 이(가) 없습니다. README의 "로컬 실행"을 확인하세요.`)
  }
  return { plugins: [react()] }
})
