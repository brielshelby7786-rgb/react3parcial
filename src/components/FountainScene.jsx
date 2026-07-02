import houseImage from '../img/images.png'

export default function FountainScene() {
  return (
    <div
      className="fountain-scene"
      style={{ backgroundImage: `url(${houseImage})` }}
    >
      <div className="scene-overlay" />
      <div className="fountain-watermark">Potosí</div>
    </div>
  )
}
