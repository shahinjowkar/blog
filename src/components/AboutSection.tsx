export default function AboutSection() {
  return (
    <div className="jsx-7b743a21530b6b17 Header space-y-3">
      <div className="jsx-7b743a21530b6b17 heading relative overflow-hidden flex space-x-4">
        {/* Left: Image - Separate rounded card */}
        <div className="w-[200px] overflow-hidden rounded-3xl">
          <img
            src="/heroBG.png"
            alt="Shahin Jowkar"
            className="h-full w-full object-cover"
          />
        </div>
        {/* Right: Content - Separate rounded card */}
        <div className="flex-1 bg-[#1F2937] p-8 rounded-3xl">
          <h2 className="text-3xl font-extrabold text-white mb-2">
            Shahin Jowkar
          </h2>
          <p className="text-sm text-white mb-2">
            I write software and other philosophical stuff. <br />  <span className="font-bold text-gray-300">About me (Resume) →</span>
          </p>
          <div className="flex space-x-4">
            {/* Email */}
            <a href="mailto:shahin@example.com" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </a>
            {/* GitHub */}
            <a href="https://github.com/shahinjowkar" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a href="https://linkedin.com/in/shahinjowkar" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </a>

          </div>
        </div>
      </div>
    </div>
  );
} 