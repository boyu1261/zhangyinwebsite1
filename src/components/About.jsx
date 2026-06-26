import BorderGlow from './BorderGlow';
import Ferrofluid from './Ferrofluid';
import AnimatedContent from './AnimatedContent';
import LazyImage from './LazyImage';
const About = () => {
 const experiences = [
 {
 period: '2026.04 - 2026.06',
 company: '南京花笙书城网络科技有限公司',
 position: '剪辑师（信息流剪辑）',
 description:
 '负责AI真人漫剧成片精彩片段切片制作，优化信息流投放素材，实现月消耗85万的投放效果。',
 },
 {
 period: '2026.03 - 2026.04',
 company: '杭州微游网络科技有限公司',
 position: '剪辑师（AI漫剧）',
 description:
 '独立负责AI漫剧全流程制作，完成素材标准化整理命名、分镜脚本落地、粗剪+精剪，高效交付多集成片。',
 },
 {
 period: '2025.07 - 2025.09',
 company: '春建电子科技有限公司',
 position: '数据标注专员',
 description:
 '参与智能驾驶系统AI学习数据全流程处理，完成前期场景数据拍摄、后期目标检测数据人工精准标注。',
 },
 {
 period: '2022.03 - 2022.04',
 company: '好学微客科技有限公司',
 position: '内容创作专员（漫画解说赛道）',
 description:
 '独立负责抖音解说账号从0到1搭建，完成账号定位、昵称/头像/简介策划、内容选题、文案撰写等。',
 },
 ]
 const stats = [
 { value: '98%', label: '客户满意度' },
 { value: '100+', label: '完成项目' },
 { value: '50+', label: '合作客户' },
 { value: '24h', label: '响应时间' },
 ]
 const tags = [
 'AI视频剪辑',
 '真人转漫',
 '漫画解说',
 '短视频创作',
 'AE特效',
 'Premiere Pro',
 '分镜脚本',
 '后期剪辑',
 ]
 return (<section id="about" style={{
 background: '#0a0a0f',
 padding: '100px 0',
 position: 'relative',
 overflow: 'hidden',
 }}>
 <Ferrofluid
 colors={["#4a7ac8","#8bbf3d","#f64d6a"]}
 speed={0.5}
 scale={1}
 turbulence={1}
 fluidity={0.1}
 rimWidth={0.2}
 sharpness={3}
 shimmer={1}
 glow={2}
 flowDirection="down"
 opacity={0.6}
 mouseInteraction={true}
 mouseStrength={1}
 mouseRadius={0.3}
 />
 <div className="container mx-auto px-6" style={{ position: 'relative', zIndex: 1 }}>
 <AnimatedContent distance={50} direction="vertical" duration={0.8} ease="power3.out" initialOpacity={0} scale={1} threshold={0.2}>
 <h2 className="section-title">关于我</h2>
 </AnimatedContent>

 <div style={{
 display: 'grid',
 gridTemplateColumns: '1fr',
 gap: '3rem',
 alignItems: 'center',
 marginTop: '3rem',
 }}>
 <AnimatedContent distance={80} direction="horizontal" reverse duration={1} ease="power3.out" initialOpacity={0} scale={0.95} threshold={0.2} delay={0.2}>
 <div style={{
 display: 'grid',
 gridTemplateColumns: '1fr 1.5fr',
 gap: '3rem',
 alignItems: 'center',
 }} className="about-content">
 {/* 左侧个人资料卡 - 使用BorderGlow组件 */}
 <div style={{
 display: 'flex',
 justifyContent: 'center',
 }}>
 <BorderGlow
 edgeSensitivity={30}
 glowColor="40 80 80"
 backgroundColor="#120F17"
 borderRadius={28}
 glowRadius={48}
 glowIntensity={1.3}
 coneSpread={25}
 animated
 colors={['#c084fc', '#f472b6', '#38bdf8']}
 style={{ width: '100%', maxWidth: '380px' }}
 >
 <div style={{ padding: '2em', textAlign: 'center' }}>
 <div style={{
 width: '200px',
 height: '200px',
 margin: '0 auto 1.5rem',
 borderRadius: '50%',
 overflow: 'hidden',
 border: '3px solid rgba(255, 255, 255, 0.1)',
 }}>
 <LazyImage
 src="/wo.jpg"
 alt="张印"
 style={{ width: '100%', height: '100%', objectFit: 'cover' }}
 />
 </div>
 <h3 style={{
 fontSize: '1.5rem',
 fontWeight: '600',
 color: '#fff',
 marginBottom: '0.5rem',
 }}>张印</h3>
 <p style={{ color: '#b8c2d8', marginBottom: '1.5rem' }}>AI真人/漫剧剪辑师</p>
 <button
 onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
 style={{
 padding: '0.75rem 2rem',
 borderRadius: '8px',
 background: 'rgba(255, 255, 255, 0.1)',
 border: '1px solid rgba(255, 255, 255, 0.2)',
 color: '#fff',
 fontSize: '0.9rem',
 cursor: 'pointer',
 transition: 'all 0.3s ease',
 }}
 onMouseEnter={(e) => {
 e.target.style.background = 'rgba(255, 255, 255, 0.2)';
 e.target.style.transform = 'translateY(-2px)';
 }}
 onMouseLeave={(e) => {
 e.target.style.background = 'rgba(255, 255, 255, 0.1)';
 e.target.style.transform = 'translateY(0)';
 }}
 >
 联系我
 </button>
 </div>
 </BorderGlow>
 </div>

 {/* 右侧信息 */}
 <div>
 <h3 className="font-bold text-white mb-3" style={{ fontSize: '1.75rem' }}>
 AI真人/漫剧剪辑师
 </h3>
 <p className="text-text-secondary leading-relaxed mb-6" style={{ fontSize: '1.05rem', lineHeight: 1.8 }}>
 专注于AI视频剪辑，深耕 AI 漫剧、短视频运营、平面 UI 设计多赛道。擅长从 0 到 1 搭建新媒体账号，熟练打通 AI 生成、脚本策划、剪辑特效、数据复盘全链路项目流程；独立落地 AI 漫舞、AI 漫剧、漫画解说等商业化内容项目，用视觉设计与 AI 工具打造高传播、高转化的短视频作品。
 </p>
 </div>
 </div>
 </AnimatedContent>
 </div>

 {/* 工作经历时间线 */}
 <div style={{ marginTop: '5rem' }}>
 <AnimatedContent distance={60} direction="vertical" duration={0.6} ease="power3.out" initialOpacity={0} scale={1} threshold={0.2} delay={0.2}>
 <h3 className="text-center text-white font-bold mb-12" style={{ fontSize: '1.75rem' }}>
 工作经历
 </h3>
 </AnimatedContent>

 <div style={{
 position: 'relative',
 maxWidth: '900px',
 margin: '0 auto',
 minHeight: '400px',
 }}>
 {/* 时间线 */}
 <div style={{
 position: 'absolute',
 left: '50%',
 top: '20px',
 bottom: '20px',
 width: '2px',
 background:
 'linear-gradient(to bottom, transparent, var(--color-accent), transparent)',
 transform: 'translateX(-50%)',
 zIndex: 1,
 opacity: 0,
 animation: 'timeline-appear 1s ease-out 0.3s forwards',
 }} className="timeline-line"/>

 {experiences.map((exp, index) => (<AnimatedContent
 key={index}
 distance={80}
 direction={index % 2 === 0 ? 'horizontal' : 'horizontal'}
 reverse={index % 2 !== 0}
 duration={0.7}
 ease="power3.out"
 initialOpacity={0}
 scale={0.95}
 threshold={0.15}
 delay={0.3 + index * 0.2}
 >
 <div style={{
 position: 'relative',
 marginBottom: '2.5rem',
 display: 'flex',
 alignItems: 'center',
 }} className={`timeline-item ${index % 2 === 0 ? 'timeline-left' : 'timeline-right'}`}>
 {/* 圆点 */}
 <div style={{
 position: 'absolute',
 left: '50%',
 top: '50%',
 width: '16px',
 height: '16px',
 background: 'var(--color-bg-secondary)',
 border: '3px solid var(--color-accent)',
 borderRadius: '50%',
 transform: 'translate(-50%, -50%)',
 zIndex: 2,
 boxShadow: '0 0 15px var(--color-accent-glow)',
 }}/>

 {/* 内容卡片 */}
 <div style={{
 width: 'calc(50% - 30px)',
 marginLeft: index % 2 === 0 ? '0' : 'auto',
 marginRight: index % 2 === 0 ? 'auto' : '0',
 }}>
 <BorderGlow
 edgeSensitivity={25}
 glowColor="140 80 75"
 backgroundColor="#1a1a24"
 borderRadius={16}
 glowRadius={35}
 glowIntensity={1.2}
 coneSpread={22}
 colors={['#22ff88', '#38bdf8', '#c084fc']}
 >
 <div style={{ padding: '1.5rem' }}>
 <div style={{
 display: 'inline-block',
 padding: '0.25rem 0.75rem',
 borderRadius: '9999px',
 background: 'rgba(34, 255, 136, 0.15)',
 color: 'var(--color-accent)',
 fontSize: '0.75rem',
 marginBottom: '0.75rem',
 fontWeight: 500,
 }}>
 {exp.period}
 </div>
 <h4 className="text-white font-semibold mb-1" style={{ fontSize: '1.1rem' }}>
 {exp.position}
 </h4>
 <p className="text-text-muted mb-3" style={{ fontSize: '0.9rem' }}>
 {exp.company}
 </p>
 <p className="text-text-secondary" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
 {exp.description}
 </p>
 </div>
 </BorderGlow>
 </div>
 </div>
 </AnimatedContent>))}
 </div>
 </div>

 </div>

 {/* 响应式样式 */}
<style>{`
@keyframes timeline-appear {
 from { opacity: 0; }
 to { opacity: 1; }
}
@media (max-width: 900px) {
 .about-content { grid-template-columns: 1fr !important; gap: 2rem !important; }
 .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
 .timeline-line { left: 20px !important; }
 .timeline-item > div:last-child { width: calc(100% - 50px) !important; margin-left: 50px !important; margin-right: 0 !important; }
}
@media (max-width: 600px) {
 div[style*="grid-template-columns: repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
}
`}</style>
 </section>)
}
export default About