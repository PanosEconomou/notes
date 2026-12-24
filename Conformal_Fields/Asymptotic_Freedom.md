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
\mathcal{L}_D(\psi, A) = \ast \langle \psi, (i\rlap{\,/}D -m) \psi \rangle.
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
h = i \gamma^t (\rlap{\,/}\nabla + m - i\gamma^tA_t).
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
\not \partial \psi + m\psi = 0.
$$
So assume that we have found solutions for $\psi$ of the form $\psi(x) = a_k u^k(x)$ for a collection of orthonormal eigenfunctions $u_k$ such that $h u^k = E_k u^k$. This way, we can write the actual Hamiltonian as
$$
H = \int d^{d-1}x\, \psi^\dagger h \psi = \sum_k E_k a_k^\dagger a_k.
$$
where $\{a_k,a_l^\dagger\} = \delta_{kl}$. Whatever discretization we pick will give us a scheme like this one. This means that the energy level $E_k$ is either filled or not. We have reached the famous Dirac sea. What we have seen is that for every eigenvalue of $h^2$ we can support two eigenvalues for $h$ with the opposite sign of the energies. The vacuum we will choose is that one that has filled all the negative energy states, i.e. all the holes. So we consider a state $v$ such that
$$
Hv = E_v v \qquad E_v = \sum_{E_k < 0}E_k.
$$
So for each eigenvalue $\lambda$ of $h^2$ (notice that it is bounded from below and always positive in our normalization) we can find that
$$
E_v = -\frac{1}{2}\sum_{\lambda \in \text{Eig}(H)} \sqrt{\lambda}.
$$
The $\frac12$ is there because we sum all the eigenvalues including multiplicity, so we are actually double counting the states with positive energies as well since they have the same eigenvalue for $h^2$.

So the eigenvalues of $h^2$ right now can be given by looking at the harmonic oscillator directly. Perhaps the best way to see this is to introduce $\pi = k - A$. This way we can see that
$$
h^2 = \pi^2 + m^2.
$$
 Now let's look at the algebra of $\pi$ components, we can quickly see that
$$
[\pi_i,\pi_z] = 0 \qquad [\pi_x,\pi_y] = i B,
$$
so we have a free particle with $\pi_z$ worth of eigenvalues, while the other two look like we have $\frac{\pi_y}{B}$ be the conjugate position to $\pi_x$ in a harmonic oscillator potential. This means that the spectrum would be
$$
\lambda_{n,k} = (2n + 1)B + k^2 + m^2.
$$
 where $n\in\mathbb{Z}_{\geq 0}$ and $k\in\mathbb{R}$. This makes sense. The configurations of electrons in a constant magnetic field are spinning things with quantized energy because of spin, but also the magnetic field will not affect z direction motion so that remains as is. Therefore the naive expression for the vacuum energy is going to be
$$
E_v  = -\frac{1}{2}\sum_{n \in \mathbb{Z}_{\geq 0}} \int_{\mathbb R} \sqrt{(2n+1) B + k^2 + m^2}\, dk.
$$
This requires regularization. But before we go there, it is probably a good idea to touch base with asymptotic freedom.



# Effective Charge in QED

Take the QED Lagrangian and turn on RG. We want to calculate how the charge flows. As we zoom out and average, does the charge look stronger, weaker, or what?

## Classical Expectations

The QED Lagrangian we wrote earlier is 
$$
\mathcal{L}(A,\psi) = -\frac{1}{2e^2}F\wedge\ast F + \ast \langle \psi, (i\rlap{\,/}D -m) \psi \rangle.
$$
In $d=4$ we notice that $e$ is dimensionless, and the only dimensionful parameter is $m$. So classically, at $m=0$ we would expect this to define a conformal field theory since the first and second terms are scale invariant. Therefore, classically we expect to see fluctuations only at a scale higher than the mass since for really large masses we won't have enough energy to excite the electron so it's pinned. This means that corrections to the charge due to interactions with the electron should stop, and then we would effectively have a Yang Mills action. However, that thing is conformally invariant in $4$ dimensions so we should expect to see no further interactions!

This picture roughly holds true in the quantum theory as well. Yang Mills is still conformal as a QFT in $d=4$ so once we look at an energy much lower than the mass, we will eventually "freeze" our flow since we will not have enough energy to create electrons. However, unlike the classical case, integrating out the free fermion action leads to further corrections evens at $m=0$. These are the corrections we want to calculate. Consider the effective correction to the action given by
$$
e^{i\Gamma(A)} := \int D\bar\psi D\psi\, e^{iS_{D}(A,\psi)},
$$
for some fixed $A$. This is the thing we calculated before for $A$ being a constant magnetic field in the $z$ direction. Let's look at what kind of diagrams contribute to it.  













