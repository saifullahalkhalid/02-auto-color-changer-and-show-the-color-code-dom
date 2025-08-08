




window.onload = () => {
      main();
    };

    function main() {
      const root = document.getElementById('root');
      const btn = document.getElementById('change-btn');
      const output = document.getElementById('output');
      let intervalId = null;

      btn.addEventListener('click', function () {
        if (intervalId === null) {
          // Start color changing
          intervalId = setInterval(() => {
            const bgColor = generateHexColor();
            root.style.backgroundColor = bgColor;
            output.value = bgColor;
          }, 300);
          btn.textContent = 'Stop Color';
          
        } else {
          // Stop color changing
          clearInterval(intervalId);
          intervalId = null;
          btn.textContent = "Let's Go";
        }
        
      });
    }


   // Random RGB color generator

//    #000000 #ffffff
    function generateHexColor() {
      const red = Math.floor(Math.random() * 256);
      const green = Math.floor(Math.random() * 256);
      const blue = Math.floor(Math.random() * 256);
      return `#${red.toString(16)}${green.toString(16)}${blue.toString(16)}`;
    }