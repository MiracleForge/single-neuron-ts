interface INeuron {
  inputs: number[];
  weights: number[];
  bias: number;
  activate(): number;
}
class Neuron implements INeuron {
  inputs: number[];
  weights: number[];
  bias: number;

  constructor(inputs: number[], weights: number[], bias: number) {
    if (inputs.length !== weights.length) {
      throw new Error("The number of weights must be the same of inputs x = w");
    }
    this.inputs = inputs;
    this.weights = weights;
    this.bias = bias;
  }

  activate(): number {
    const weightSum = this.weights.reduce(
      (sum, weight, i) => sum + weight * this.inputs[i]!,
      0,
    );
    return weightSum + this.bias > 0 ? 1 : 0;
  }
}

const neuron = new Neuron([0.5, 0.7, 0.3, 0.5], [0.3, 0.4, 0.6, 0.7], 0);

console.log(neuron.activate());
