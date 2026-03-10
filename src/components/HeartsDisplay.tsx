import { getHeartDisplay } from "../utils/getHeartDisplay";

export default function HeartsDisplay({value}:{value:number}) {
  const { fullHearts, hasHalfHeart } = getHeartDisplay(value);

  return (
    <div className="hearts-display" aria-label={`${value} hearts recovered`}>
      {Array.from({ length: fullHearts }).map((_, i) => (
       <i key={`full-${i}`} className="bi bi-heart-fill text-danger"></i>
      ))}

      {hasHalfHeart && <i className="bi bi-heart-half text-danger"></i>}

      {/* {Array.from({ length: emptyHearts }).map((_, i) => (
        <i key={`empty-${i}`} className="bi bi-heart text-danger"></i>
      ))} */}
    </div>
  );
}
