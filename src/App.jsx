import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import ProductConsulting from './pages/services/ProductConsulting'
import RapidPrototyping from './pages/services/RapidPrototyping'
import AgileDevelopment from './pages/services/AgileDevelopment'
import AIAnalytics from './pages/services/AIAnalytics'
import GenerativeAI from './pages/services/GenerativeAI'
import EHRIntegration from './pages/services/EHRIntegration'
import AllServices from './pages/services/AllServices'
import Healthcare from './pages/industries/Healthcare'
import FinancialServices from './pages/industries/FinancialServices'
import Technology from './pages/industries/Technology'
import Energy from './pages/industries/Energy'
import Government from './pages/industries/Government'
import Consumer from './pages/industries/Consumer'
import AllIndustries from './pages/industries/AllIndustries'
import WhoWeAre from './pages/about/WhoWeAre'
import Philosophy from './pages/about/Philosophy'
import Team from './pages/about/Team'
import Careers from './pages/about/Careers'
import SuccessStory from './pages/about/SuccessStory'
import Insights from './pages/Insights'
import Contact from './pages/Contact'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Services */}
        <Route path="/services" element={<AllServices />} />
        <Route path="/services/product-consulting" element={<ProductConsulting />} />
        <Route path="/services/rapid-prototyping" element={<RapidPrototyping />} />
        <Route path="/services/agile-development" element={<AgileDevelopment />} />
        <Route path="/services/ai-analytics" element={<AIAnalytics />} />
        <Route path="/services/generative-ai" element={<GenerativeAI />} />
        <Route path="/services/ehr-integration" element={<EHRIntegration />} />
        {/* Industries */}
        <Route path="/industries" element={<AllIndustries />} />
        <Route path="/industries/healthcare" element={<Healthcare />} />
        <Route path="/industries/financial-services" element={<FinancialServices />} />
        <Route path="/industries/technology" element={<Technology />} />
        <Route path="/industries/energy" element={<Energy />} />
        <Route path="/industries/government" element={<Government />} />
        <Route path="/industries/consumer" element={<Consumer />} />
        {/* About */}
        <Route path="/about/who-we-are" element={<WhoWeAre />} />
        <Route path="/about/philosophy" element={<Philosophy />} />
        <Route path="/about/team" element={<Team />} />
        <Route path="/about/careers" element={<Careers />} />
        <Route path="/about/success-story" element={<SuccessStory />} />
        {/* Other */}
        <Route path="/insights" element={<Insights />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  )
}

export default App
