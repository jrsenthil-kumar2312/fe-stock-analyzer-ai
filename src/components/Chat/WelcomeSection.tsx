import { Bot } from 'lucide-react';

interface WelcomeSectionProps {
  className?: string;
}

export function WelcomeSection({ className = '' }: WelcomeSectionProps) {
  return (
    <div className={`flex flex-col items-center text-center pt-16 ${className}`}>
      <div className="w-10 h-10 bg-dark-700 rounded-full flex items-center justify-center">
        <Bot className="w-5 h-5 text-white" />
      </div>
      <h1 className="text-2xl font-semibold text-white mt-4">
        How can I assist your portfolio today?
      </h1>
      <p className="text-gray-400 text-base mt-2 max-w-xl">
        I have real-time access to global markets, earnings transcripts, and analyst sentiments.
        Ask me anything about specific tickers or macro trends.
      </p>
    </div>
  );
}
