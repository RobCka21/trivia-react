export default function ProgressBarResult({scorePercent}) {


    const textCongratulation = choseTextCongrats()
    
    function choseTextCongrats() {
         if (scorePercent < 30) {
        return("GROS NUL !")
        } 
        if (scorePercent < 65){
            return("OUE BOF")
        }
        else {
            return("BRAVO GROS CON")
        }
}

    return (
    <div className="result-circle">
      <div
        className="result-circle-inner"
        style={{ "--progress": `${scorePercent}` }}
      >
        <span className="material-symbols-outlined result-circle-icon">
          emoji_events
        </span>
        <span className="result-circle-value">{scorePercent}%</span>
        <span className="result-circle-label">{textCongratulation}</span>
      </div>
    </div>
  );
}