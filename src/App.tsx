import { useState, useEffect } from 'react';

function App() {
  const [noClickCount, setNoClickCount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [hearts] = useState<Array<{ id: number; left: number; delay: number }>>([]);
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [disagreeClicked, setDisagreeClicked] = useState(false);
  const [buzzAudio, setBuzzAudio] = useState<HTMLAudioElement | null>(null);

  const handleNoClick = () => {
    setNoClickCount(prev => prev + 1);
    const buttonContainer = document.querySelector('.button-container');
    if (buttonContainer) {
      const buttons = buttonContainer.querySelectorAll('button');
      if (buttons.length === 2) {
        buttonContainer.insertBefore(buttons[1], buttons[0]);
      }
    }
  };

  const handleYesClick = () => {
    setShowConfirmModal(true);
    // Preload buzz sound immediately after user interaction
    const audio = new Audio('/buzz.mp3');
    audio.load();
    setBuzzAudio(audio);
  };

  const handleDisagreeClick = () => {
    setDisagreeClicked(true);
    if (buzzAudio) {
      buzzAudio.currentTime = 0;
      buzzAudio.play().catch((error) => {
        console.error('Error playing buzz sound:', error);
      });
    }
    setTimeout(() => setDisagreeClicked(false), 600);
  };

  // Auto-close modal after 30 seconds and show success
  useEffect(() => {
    if (showConfirmModal) {
      const timer = setTimeout(() => {
        setShowConfirmModal(false);
        setShowSuccess(true);
      }, 10000); // 30 seconds

      return () => clearTimeout(timer);
    }
  }, [showConfirmModal]);

  const handleEnvelopeClick = () => {
    const audio = new Audio('/romanticBG.mp3');
    audio.loop = true;
    audio.play().then(() => {
      console.log('Audio is playing');
    }).catch((error) => {
      console.error('Error playing audio:', error);
    });
    setShowEnvelope(false);
  };

  const getYesButtonSize = () => {
    const baseSize = 1 + noClickCount * 0.3;
    return Math.min(baseSize, 3);
  };

  const getNoButtonSize = () => {
    if (noClickCount === 0) return 1;
    const shrinkFactor = 1 - noClickCount * 0.15;
    return Math.max(shrinkFactor, 0.1);
  };

  const noButtonVisible = noClickCount < 6;

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`
          }}
        >
          ❤️
        </div>
      ))}

      {/* Step 1: Show only envelope */}
      {showEnvelope && (
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <div className="envelope-container" onClick={handleEnvelopeClick}>
            <img 
              src="/envelope.png" 
              alt="Envelope" 
              className="envelope-image"
            />
            <p className="click-to-open">Click to open</p>
          </div>
        </div>
      )}

      {/* Step 2: Show Valentine's question after clicking envelope */}
      {!showEnvelope && !showSuccess && !showConfirmModal && (
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <div className="content-container">
            <p className="subtext">
              Sorry for this very late invitation…
            </p>

            <p className="romantic-line">
              pero aygka balaka ky kung si Florante naay Laura,<br />ako walay lain IKAW ra
            </p>
            
            <h1 className="main-heading">
              Will you be my Valentine?
            </h1>

            
            <img 
              src="/minions-heart.gif" 
              alt="Minion with heart" 
              className="minion-gif"
            />
            
            

            <div className="button-container">
              <button
                onClick={handleYesClick}
                className="yes-button"
                style={{
                  transform: `scale(${getYesButtonSize()})`,
                }}
              >
                YES! 💖
              </button>

              {noButtonVisible && (
                <button
                  onClick={handleNoClick}
                  className="no-button"
                  style={{
                    transform: `scale(${getNoButtonSize()})`,
                    opacity: getNoButtonSize()
                  }}
                >
                  {noClickCount === 0 ? 'No' : 'Are you sure?'}
                </button>
              )}
            </div>

            {noClickCount > 0 && noClickCount < 6 && (
              <p className="hint-text">
                The YES button is looking quite nice, isn't it? ✨
              </p>
            )}
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-4">
          <div className="relative bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl shadow-2xl p-8 max-w-md w-full animate-bounce-in">
            {/* Non-working close button */}
            <button 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-400 text-2xl cursor-not-allowed opacity-50"
              onClick={(e) => e.preventDefault()}
            >
              ✕
            </button>
            
            <div className="text-center">
              <div className="text-6xl mb-4">💖</div>
              <h2 className="text-3xl font-bold text-pink-600 mb-4">
                ANA KAG YES!!!
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                By saying "YES," you're agreeing to be my Valentine!
              </p>
              
              <button
                onClick={handleDisagreeClick}
                className={`px-6 py-3 bg-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-400 transition-colors ${
                  disagreeClicked ? 'animate-shake' : ''
                }`}
              >
                Disagree
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Show success page after clicking yes */}
      {showSuccess && (
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <div className="content-container">
             <h1 className="success-heading">
              I love you bebe💖
            </h1>

            <img 
              src="/funny-minions.gif" 
              alt="Funny minions celebrating" 
              className="success-minion-gif"
            />
            
            <p className="success-message">
               abi nkog karot ang makapanindot sakong mata, imo mn diayng kagwapa✨
            </p>
          </div>

          <div className="celebration-sparkles">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="sparkle-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              >
                ✨
              </div>
            ))}
          </div>

          {/* Floating images in the background */}
          <div className="floating-image-container">
            {[...Array(10)].map((_, i) => {
              const useFace1 = Math.random() > 0.5; // Randomly choose between face.jpg and face1.jpg
              const shouldTilt = Math.random() > 0.5; // Randomly decide if image should tilt
              const horizontalTilt = shouldTilt ? (Math.random() - 0.5) * 200 : 0;
              return (
                <div
                  key={i}
                  className="floating-image-wrapper"
                  style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${4 + Math.random() * 3}s`,
                    '--horizontal-tilt': `${horizontalTilt}px`
                  } as React.CSSProperties & { '--horizontal-tilt': string }}
                >
                  <img 
                    src={useFace1 ? "/face1.jpg" : "/face.jpg"}
                    alt="Floating face" 
                    className="floating-image red-circle-frame"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
