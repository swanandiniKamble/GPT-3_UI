import React from 'react';
import './features.css';
import Feature from '../../components/feature/Feature';

const featureData = [
  {
    title: "Improving and distrusts instantly",
    text: "Our GPT-3 powered chatbot is designed to improve learning by providing clear explanations and resolving doubts instantly. It acts as a knowledge companion for students, making education more engaging, accessible, and effective anytime, anywhere."
  },
  {
    title: "Become the tended active",
    text: "With GPT-3, learning becomes more interactive and engaging. It doesn’t just answer questions — it becomes a trusted, active companion in your educational journey, guiding you instantly whenever you need support."
  },
  {
    title: "Message or am nothing",
    text: "With GPT-3, every message matters — without it, learning is nothing."
  },
  {
    title: "Really boy law country",
    text: "GPT-3 breaks barriers of region, law, and background — empowering every learner, from any country, to access knowledge instantly."
  }
];

const Features = () => {
  return (
    <div className="gpt_feature section_padding" id="feature">
  <div className="gpt_feature-content">
    <div className="gpt_feature-heading">
      <h1 className="gradient_text">
        The Future Is Now And You Just Need To Realize It. Step Into Future Today & Make It Happen.
      </h1>
      <p>Request Early Access to Get Started</p>
    </div>

    <div className="gpt_feature-container">
      {featureData.map((item, index) => (
        <Feature title={item.title} text={item.text} key={item.title + index} />
      ))}
    </div>
  </div>
</div>
  );
};

export default Features;
