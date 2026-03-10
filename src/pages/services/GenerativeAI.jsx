import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function GenerativeAI() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/services/all">Services</Link>
            <span>/</span>
            <span>Generative AI</span>
          </div>
          <h1 className="page-header__title">Generative AI</h1>
          <p className="page-header__description">
            Harness the power of large language models and AI agents. Build innovative applications that leverage the latest generative AI technologies.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">LLM Integration</h3>
              <p className="capability-card__text">
                Integrate leading language models like GPT-4, Claude, and others into your applications.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">AI Agents</h3>
              <p className="capability-card__text">
                Build autonomous agents that can reason, plan, and take actions to accomplish complex tasks.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">RAG Systems</h3>
              <p className="capability-card__text">
                Retrieval-Augmented Generation systems that combine LLMs with your proprietary knowledge base.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Fine-tuning</h3>
              <p className="capability-card__text">
                Customize language models on your domain-specific data for improved accuracy and performance.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Prompt Engineering</h3>
              <p className="capability-card__text">
                Develop effective prompts and chains that maximize model capabilities for your use case.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">AI Strategy</h3>
              <p className="capability-card__text">
                Define your AI strategy, use cases, and roadmap aligned with business objectives.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Use Cases We Solve</h2>
          <div className="engagement-grid">
            <div className="engagement-card">
              <h3 className="engagement-card__title">Intelligent Assistants</h3>
              <p className="engagement-card__text">
                Build chatbots, copilots, and virtual assistants that understand context and provide helpful responses.
              </p>
              <div className="engagement-card__best-for">
                <strong>Applications:</strong> Customer support, internal tools, specialized domain assistants.
              </div>
            </div>
            <div className="engagement-card">
              <h3 className="engagement-card__title">Content Generation</h3>
              <p className="engagement-card__text">
                Generate high-quality content at scale including writing, summarization, and translation.
              </p>
              <div className="engagement-card__best-for">
                <strong>Applications:</strong> Marketing, documentation, knowledge management.
              </div>
            </div>
            <div className="engagement-card">
              <h3 className="engagement-card__title">Data Analysis</h3>
              <p className="engagement-card__text">
                Automated analysis and insights from unstructured data including documents and conversations.
              </p>
              <div className="engagement-card__best-for">
                <strong>Applications:</strong> Research, compliance, sentiment analysis.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to leverage Generative AI?</h2>
          <p className="cta-section__text">
            Let's explore how generative AI can transform your business and create new opportunities.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary">
              Let's get started
              <span className="btn-arrow">→</span>
            </button>
            <button className="btn btn--outline">Schedule a Call</button>
          </div>
        </div>
      </section>
    </div>
  );
}
