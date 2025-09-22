import { _decorator, Component, ParticleSystem } from 'cc';
const { ccclass, type } = _decorator;

@ccclass('particleButtonManager')
export class particleButtonManager extends Component {
  private _particles: ParticleSystem[] | null = null;

  start() {
    this._particles = this.getComponentsInChildren(ParticleSystem);
  }

  activateParticles = (count: number) => {
    for (let i = 0; i < count; i++) {
      console.log('i', this._particles[i]);
      this._particles[i].play();
    }
  };

  stopParticles = () => {
    for (const particle of this._particles) {
      particle.stop();
    }
  };
}
