export default function HeroSection() {
  return (
    <div className="jsx-7b743a21530b6b17 Header space-y-3">
      <div className="jsx-7b743a21530b6b17 heading relative overflow-hidden rounded-3xl p-8">
        {/* Background image with opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45"
          style={{
            backgroundImage: 'url("/heroBG.png")'
          }}
        ></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-xl sm:text-xl md:text-2xl font-bold mb-1 text-white">
            Solve for Impact 🌍 Build to Learn 🧱 Stay Curious 🔍
          </h1>
          <p className="text-sm text-gray-200 max-w-2xl mx-auto">
            Quiet reflections  — learning to think clearly, build boldly, and stay useful in a changing world.
          </p>
        </div>
      </div>
    </div>
  );
} 