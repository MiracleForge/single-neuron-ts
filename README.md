## The Linear Unit

### Notes

This project is my **first study** about neurons and neural networks.  
Using this 2 articles above for creating my first exploration of how a single neuron works and how to implement one from scratch in **TypeScript**.

A **neuron** is the fundamental component of a neural network.  
The **Linear Unit** (or Linear Neuron) is defined by:

\[
y = w x + b
\]

---

### Components

- **x**: Input. Each connection has an associated weight **w**.
- **w**: Weight. When the input flows through the connection, it is multiplied by the weight. Neural networks learn by adjusting these weights.
- **b**: Bias. A special weight with no direct input. In diagrams, it is often represented as `1`, since `1 * b = b`. The bias allows the network to shift the output independently of the input.
- **y**: Output. The neuron sums all weighted inputs and adds the bias to produce the output.

---

### Activation

The neuron's output (activation) is calculated as:

\[
y = w \cdot x + b
\]

This is the fundamental operation of a linear neuron.

---

### References

- [Building a Basic Neural Net Using JavaScript (Medium)](https://medium.com/@pat_metzdorf/building-a-basic-neural-net-using-javascript-1f554780dc60)
- [A Single Neuron (Kaggle Notebook)](https://www.kaggle.com/code/ryanholbrook/a-single-neuron#Your-Turn)
