# Asymptotic Freedom

I somehow missed really understanding how to play with RG in QED and QCD so let's fix that by playing with Asymptotic freedom a bit to find cool results that go beyond these two systems.

[toc]

# Landau Levels

In a constant magnetic field an electron rotates. Quantizing that gives us discrete energy levels called Landau levels. Since we will use these extensively to understand the effects of renormalization group flows let's understand them a little bit by pulling them out of gauge theories. 

## Yang Mills and Fermions

The after some rescaling of the gauge field we can give the Yang Mills Lagrangian to be
$$
\mathcal{L}_{YM}(A) = -\frac{1}{2g^2}\Tr F\wedge\ast F,
$$
for some coupling $g^2$ often called the fundamental charge, where we have assumed the connection $d_AX = dX - iA\wedge X$. Now we can add fermions to this, by picking a [spin structure](../Quantum_Fields/Spinors.md) over our manifold and after a bunch of conventions we can add the minimally coupled Dirac Lagrangian
$$
\mathcal{L}_D(\psi, A) = \ast \langle \psi, (i\centernot{D} -m) \psi \rangle.
$$
Notice that the only coupling here is $m$. So our full Lagrangian here is 
$$
\mathcal{L}(\psi, A) = \mathcal{L}_{YM}(A) + \mathcal{L}_{D}(\psi, A).
$$

## The levels

Let's go to the example where the gauge group is $U(1)$ and ask what are the energy spectrum of a charged particle in a constant magnetic field. To make things easier, let's consider the massless case. Let's consider the Hamiltonian then. We can define it by the hamiltonian density
$$
\mathcal{H} = \left\langle \Pi, \frac{\delta \mathcal L}{\delta \partial_t  \psi}\right\rangle - \mathcal L = \psi^\dagger h\psi,
$$
where $h$ is given by
$$
h = i \gamma^t (\centernot{\nabla} + m - i\gamma^tA_t).
$$
One easy thing we can do is to gauge fix $A_t=0$ in which case we can find 
$$
h^2= (-i\nabla -A)^2 + m^2.
$$
The reason why we might be interested in doing this is because $h^2$ has the same eigenvalues as $h$ up to $\pm$ signs. So if we understand the quantization of $h^2$ we can understand that of $h$. More importantly though, it looks like it has a familiar form from quantum mechanics! So let's put everything on a constant magnetic field $B$ along the $\hat z$ direction. A potential for that could be $A = (0,0,Bx,0)$ in our chosen gauge. With this we can expand $h^2$ directly to find
$$
h^2 =-\nabla^2 + 2iBx\frac{\partial}{\partial y} + B^2 x^2 + m^2
$$
 which is dangerously close to the harmonic oscillator. In fact if we define $k_i = -i\partial_i$ for the momenta we can make this look like
$$
h^2 = k_x^2 + B^2\left(x -\frac{k_y}{2B}\right)^2 + k_z^2 + m^2.
$$
This is very cool! Let's understand this. 

## Dirac Quantization Reminder

One thing to answer is where the harmonic oscillator actually is. Right now we can pick a set of orthonormal modes to write our fermions in. A good way to do this is to write down the free Dirac equation and get
$$
\centernot \partial \psi + m\psi = 0.
$$
We find that there are two solutions based on the two chiralities. Given a momentum $p$ on the future light cone such that $p^2 = -m^2$ we find solutions of the form
$$
\psi = u_s(p)e
$$


















