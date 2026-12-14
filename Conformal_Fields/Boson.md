# Boson

An almost fully solved Conformal Field Theory is the free boson.  This is a repository of conventions, useful facts, and quick reference since more complicated tools in CFT are designed to emulate the ones used to study this theory.

[toc]

# Quantization

Let's start with the hello world description of a free boson. Let $\Sigma$ be a Riemann surface then a free boson $X:\Sigma \to M$ is an embedding to a 1-dimensional manifold $M$ known as the *target* space.

## Aside on the Action

We will consider two main cases of a the free boson, one is when $M = \mathbb{R}$ and the other is when $M = S^1$ which is known as the compact boson. When we have something that is other than $\mathbb{R}$, however, we have to be careful on how we define the action. For a map $X \in C^\infty(\Sigma, \mathbb{R})$ we define the action $S:C^\infty(\Sigma, M) \to \mathbb{R}$ as
$$
S(X) \coloneqq \frac{g}{2} \int_{\Sigma} dX\wedge \ast dX
$$
> In string theory we call $g = \frac{1}{2\pi \alpha'}$ for some constant $\alpha'$.

But for the circle, this doesn't strictly make sense. Up to scaling there is a unique arclength form on circle $\omega \in \Omega^1(S^1)$ such that
$$
\int_{S^1} \omega = 2\pi R,
$$
where $R$ is the radius of the circle. Now we can take the pullback $X^\ast \omega$ and define the action as $S(X) = \frac{g}{2}\int_\Sigma X^\ast \omega \wedge \ast X^\ast \omega$. Since the latter is clunky we will use the notation introduced above to denote the action in both cases and kinda forget about $\omega$. 

## Equations of Motion

Any Riemann surface admits complex coordinates $z, \bar z:U\subset \Sigma \to \mathbb{C}$ such that the complex structure there is given by $J = i\left( dz \otimes \frac{\partial }{\partial z} - d\bar z \otimes \frac{\partial }{\partial \bar z} \right)$ and hence the volume form is given by $\omega = \frac{i}{2}dz\wedge d\bar z$. Therefore we can see that  the equations of motion are given by
$$
d\ast dX = 2i\partial \bar \partial X = 0.
$$
This means that $X$ admits solutions of the form $X(z,\bar z) = X_L(z) + X_R(\bar z)$. From this we see that $\partial X_L$ is a holomorphic form and $\bar \partial X_R$ is an antiholomorphic form. The better part is that we can write a mode expansion for any function on the complex plane simply by taking its Laurent series. Therefore, we would have 
$$
\begin{align*}
\partial X_L(z) = -i\sum_{n \in \mathbb{Z}}\alpha_n z^{-n-1}dz && \bar \partial X_R(\bar z) = -i\sum_{n\in \mathbb{Z}} \tilde \alpha_{n}\bar z^{-n-1} d\bar z.
\end{align*}
$$
As a result, the most general solution for $X$ has the form
$$
\begin{align*}
X_L(z) = C_L + ip\log z + i\sum_{n \in \mathbb{Z}} \frac{\alpha_n}{n}z^{-n} && X_R(z) = C_R + ip\log \bar z + i\sum_{n \in \mathbb{Z}} \frac{\tilde \alpha_n}{n}z^{-n},
\end{align*}
$$
where $C_L,C_R \in \mathbb{C}$ and $p\in \mathbb{R}$, we also conventionally call $C_L + C_R= x \in \mathbb{R}$ the zero mode, to obtain
$$
X(z,\bar z) = x + ip\log z\bar z + i\sum_{n\in \mathbb{Z}} \frac{1}{n} \left( \alpha_n z^{-n} + \tilde \alpha_n\bar z^{-n} \right),
$$
with the requirement that $\alpha_n^\ast = \alpha_{-n}$ in order for $X$ to remain real. We are almost ready to quantize this model. But we won't use these conventions so that I can make things hard enough to force myself to worth through all the conventions at least once.



# Boundary Conditions

One of the things that the free boson is still useful for is as a prototypical example for generalizations in modern problems. In particular it is super useful when we think about boundary conditions, so it would be nice to try and analyze that. Let's figure that out. We talked about boundaries rigorously [here](../Quantum_Fields/Boundaries.md), but really the intution for our purposes here is that a **boundary condition** is a choice of fields (i.e. A subpace $\hat F$ of some Banach space of fields $F$) together with a boundary term added to the action such that the variational problem is "well defined" in the following sense.

**<u>Definition:</u>** Given an action $S: \hat F \to \mathbb{R}$ from some Banach subspace $\hat F$ the **variational problem is well defined** if $\delta_{\eta}S(X)$ exists for all $X \in \hat F$ and $\eta \in T_{X}\hat F$. By the way we define the set of variations or the **tangent space** of a Banach subspace $\hat F$ at $X \in \hat F$ by
$$
T_X \hat F = \{ h \in \hat F \mid \exists \epsilon >0 \text{ s.t } X+th \in \hat F\ \forall |t| < \epsilon \}.
$$
By the way this has the result that $T_X F = F$ for a Banach space $F$. Anyway this helps us think about the variational problem a little bit more carefully. 

As a result, the only possible boundary conditions that we can put in there must satisfy for any variation $\eta$ 
$$
\int_{\Sigma} d(\ast \eta dX) = \int_{\partial \Sigma} \ast \eta dX,
$$
which means that in this case the only boundary conditions must satisfy $dX = 0$ when pulled on the boundary of $\Sigma$. Let's work this out carefully.

**<u>Proposition:</u>** Some conformally invariant boundary conditions for a free boson are
$$
\begin{align*}
\left.\frac{\partial X}{\partial \tau}\right|_{\partial \Sigma} = 0 && \text{or} && \left.\frac{\partial X}{\partial \sigma}\right|_{\partial \Sigma} =0,\ B = \int_{\partial \Sigma} \alpha dX.
\end{align*}
$$
for some $\alpha \in \mathbb{R}$. 

***Proof:*** Let's first consider the case where we add no boundary terms. We want to restrict our space of fields to $F$ such that $\int_{\partial \Sigma} \ast \eta dX$ vanishes for all $X \in F$ and $\eta \in T_X F$. 

Consider the map $f:  \mathbb{R}\to \mathbb{C}$ given by $x \mapsto (z,\bar z) = (x,x) $. Then we see that 
$$
\begin{align*}
f^\ast \ast dX 
&= f^\ast \left( \ast \partial X +\ast \bar \partial X \right) = -if^\ast \left(  \partial X - \bar \partial  X \right) = -i \left.\frac{\partial X}{\partial z}\right|_{\partial \Sigma} dx + i \left.\frac{\partial X}{\partial \bar z}\right|_{\partial \Sigma} dx.
\end{align*}
$$
In coordinates where $x = \pm e^{\tau}$ (depending on the values of $\sigma \in \{0,\pi\}$) we can use chain rule to get
$$
f^\ast \ast\eta dX = -ix \eta \left. \frac{\partial X}{\partial \sigma}\right|_{\partial \Sigma} dx.
$$
If we assume that $\frac{\partial X}{\partial \sigma} = 0$ on the boundary we recover the Neumann condition and we won't even need to restrict our set of fields further. Alternatively we are forced to say that we pick our set of fields such that all variations $\eta$ must vanish on the boundary. This implies that $X$ is forced to pick a fixed value on the boundary, otherwise we would be able to find variations that change the values on the boundary, which would necessarily not vanish there. These boundary condition are Dirichlet.

Now though we are interested in Boundary terms that we can add. And there are soooo increadibly many. Because once we allow nontrivial physics on the line, we can pretty much find a way to attach any physical system there. That's why we impose the Conformal boundary condition. 

In other words, any boundary term can be given by $\phi(X) \in \Omega^1(\partial \Sigma)$ to have the form
$$
B  = \int_{\partial \Sigma} \phi(X) = \int_{\Sigma} d\phi(X).
$$
While all of these preserve the equations of motion not all are conformal. For example, we want an operator that has scaling dimension $\Delta = 1$ so that the action is conformal under scalings. This means that $\phi$ is a marginal operator. In addition to that, we want it to be exactly marginal, that is under RG flow we don't go away, i.i.e. we want its $\beta$ function to vanish. But we could also find other non-local boundary terms that are still conformal, i.e. we just picked an isolated fixed point somewhere. 

Since this needs to have dimension $1$ let's consider 
$$
B = \int_{\partial \Sigma} \alpha dX,
$$
for some $\alpha \in C^\infty (\Sigma)$. Then we can see that after doing the variation we have the following boundary contributions
$$
\int_{\partial \Sigma} \eta(\ast dX - d\alpha),
$$
where we have used stokes and that the boundary has empty boundary. Now we can play the same game. Forcing $\eta$ to vanish achieves Dirichlet so whatever, but forcing the rest to vanish is equivalent to
$$
f^\ast \ast dX = f^\ast d\alpha \implies -i \left.\frac{\partial X}{\partial z}\right|_{\partial \Sigma} + i \left.\frac{\partial X}{\partial \bar z}\right|_{\partial \Sigma} = \left.\frac{\partial \alpha}{\partial z}\right|_{\partial \Sigma} + \left.\frac{\partial \alpha}{\partial \bar z}\right|_{\partial \Sigma}.
$$
which in our favorite coordinates reads
$$
\left.\frac{\partial X}{\partial \sigma}\right|_{\partial \Sigma} = \left.\frac{\partial \alpha}{\partial \tau}\right|_{\partial \Sigma}.
$$
However, there is a subtlety here. The only conformal coupling we can pick here is constant $\alpha$. This way we recover the pure Neumann boundary condition we already know and love, but with the subtlety that there is an extra phase in the Lagrangian now. We will see how this plays in a second. 
$$
\begin{equation}\tag*{$\Box$}\end{equation}
$$
A useful parameterization that comes from radial quantization is $z = e^{-iw}$, where $w = \sigma + i \tau$, where $\sigma$ is a compact spatial coordinate in $[0,l]$ for some $l>0$ usually set to $\pi$ or $2\pi$, while $\tau \in \mathbb{R}$ is the Euclidean time. Setting boundary conditions effectively amounts to setting conditions on $w$. 

For example say we can pick $z= - e^{-iw} = e^{-i\sigma +\tau}$ for $\sigma \in [0,\pi]$. We often also impose that $X$ should descend into the quotient on a circle. This means that $X$ should be a periodic function such that $X\sim X + 2\pi R$ so we can write $\theta \coloneqq \frac{X}{R}$ to be the normalized free boson. Let's work out its mode expansion in some convenient place. We know that it should also satisfy
$$
\partial \bar \partial \theta =0\implies \theta(z,\bar z) = \theta_L(z) + \theta_R(\bar z).
$$
Since $\partial \theta_{L}$ and $\partial \theta_R$ are analytic functions we can expand them in modes, as if $z$ was valued in the entire complex plane. This would imply that their Laurent expansion would be 
$$
\begin{align*}
\partial \theta = -i\sum_{n\in \mathbb{Z}} \theta_{n} z^{-n-1} && \bar \partial \theta = -i\sum_{n\in \mathbb{Z}} \tilde \theta_{n} \bar z^{-n-1},
\end{align*}
$$
which implies that
$$
\theta = \frac{X_{0}}{R} -i \theta_0 \log z -i \tilde \theta_0 \log \bar z + i\sum_{n\neq 0}\frac{1}{n}\left( \theta_n z^{-n} + \tilde \theta_{n} \bar z^{-n}\right)
$$
In addition the fact that $\theta$ is real implies that $\theta_n = \theta_{-n}^{\ast}$. 

## Dirichlet

Dirichlet boundary conditions (i.e. $\theta(\text{Re\,}z) = \alpha$ which implies that $\theta(\sigma = 0) = \theta(\sigma = \pi) = \alpha$) imply
$$
0= \frac{\partial \theta}{\partial \tau} = \partial \theta \frac{\partial z}{\partial \tau} + \bar \partial \theta \frac{\partial \bar z}{\partial \tau} = z\partial \theta + \bar z \bar \partial \theta \implies \theta_n = - \tilde \theta_n \text{ for } n\neq 0.
$$
For $\theta_0$ we see that for all $\tau$
$$
\frac{X_0}{R} -i (\theta_0 + \tilde \theta_0) \tau = \alpha \implies \alpha = \frac{X_0}{R} , \ \theta_0 = - \tilde \theta_0.
$$
Therefore the solution is given by
$$
\theta = \alpha -i \theta_0 \log \frac{z}{\bar z} + i\sum_{n\neq 0} \frac{\theta_n}{n}(z^{-n} - \bar z^{-n}).
$$
Also notice that $\text{log\,}\frac{z}{\bar z} = 2i\sigma$. Putting $\sigma = \pi$ and imposing the same condition we get that $\theta_0 = 0$ since $\alpha = \alpha + 2\pi \theta_0$. This is amazing by the way, because it seems that it might not be possible to write a consistent function on the UHP that has different boundary conditions on the lhs and rhs. But this is what is fixing it! Had we said that $\theta(\sigma = \pi) = \alpha + 2\pi\beta$ for some $\beta \in \mathbb{R}$ we would've found $\theta_0 = \beta$.

There is one more thing though! We know that $\theta \sim \theta + 2\pi$, which means that $\theta(\sigma = 0) = \alpha + 2\pi n$, while $\theta(\sigma = \pi) = \alpha + 2\pi m$ for integers $n,m \in \mathbb{Z}$. Therefore the true general form of $\theta$ can have inequivalent windings such that 
$$
\theta(\sigma=0) - \theta(\sigma = \pi) = \alpha - \beta + 2\pi n = 2\pi \theta_0,
$$
for the context here $\alpha = \beta$ but I wanted to write it explicitly ok? This effectively fixes $\theta(\sigma = \pi) = \alpha -2\pi m$, which implies $\theta_0 \in \mathbb{Z}$. The general form of the solution is given by
$$
\theta = \alpha-i n \log \frac{z}{\bar z} + i\sum_{n\neq 0} \frac{\theta_n}{n}\left( z^{-n} - \bar z^{-n} \right).
$$
So if we fix $n$ we then have a tower of oscillators that fully specify our states. Now let's do the Same thing for Neumann Boundary conditions. In particular we can ask for the conformal weights of these things. We can find them by
$$
L_0 = \frac{1}{2\pi i}\int_{S^1} T(z) z dz = -gR^2i \int_{S^1}z^{-n-m-1}{:}\theta_n\theta_m{:} =  2\pi gR^2 \theta_0^2 + 4\pi gR^2\sum_{n>0} \theta_{n}\theta_{-n}.
$$
So the conformal weights in this case are simply $2\pi gR^2 n^2$.

## Neumann

Neumann conditions of CFT fame are given by saying
$$
0 = \frac{\partial \theta}{\partial \sigma} = \partial \theta \frac{\partial z}{\partial \sigma} + \bar \partial \theta \frac{\partial \bar z}{\partial \sigma} = -iz\partial \theta + i\bar z \partial \theta \implies \sum_{n \in \mathbb{Z}} \left(\tilde \theta_n x^n -\theta_n x^n  \right) = 0,
$$
where we plugged in $\sigma = 0$. This finally can only be solved by $\theta_n = \tilde \theta_n$ which implies that
$$
\theta(z,\bar z) = \frac{X_0}{R} -i\theta_0 \log z\bar z + i \sum_{n\neq 0} \frac{\theta_n}{n} \left( z^{-n} + \bar z^{-n} \right).
$$
But this naively seems that unlike Dirichlet boundary conditions we only have 1 Neumann condition. This makes little sense, because under T-duality we should exchange the two. The extra degree of freedom comes because we can keep adding a boundary term in this action of the form
$$
B = 2\pi i g R\int_{\partial \Sigma_1} \alpha dX + 2\pi i g R\int_{\partial \Sigma_2} \beta dX.
$$
where we have used $\partial \Sigma_i$ to denote the disconnected components of the boundary. The reason for the $i$ factor is that we added it on Lorentzian signature and then Wick rotated. This means that we have to be a bit more careful because the canonical commutation relations have changed in the presence of this term! Let's work them out in its absence and then in its presence. The canonical position here would be 
$$
\Theta_0 = \frac{1}{\pi}\int_{\tau = 0} \theta d\sigma = \frac{X_0}{R} \text{ and } \partial_\tau \Theta_0 = \frac{1}{\pi}\partial_\tau \int_{\tau} \Theta_0 -2i\tau \theta_0 d\sigma = -2i\theta_0.
$$
i.e. the integration constant we introduced earlier. Meanwhile the (Lorentzian) $P_0$ is going to be
$$
P_0 = \frac{\partial L}{\partial \partial_{t}\Theta_0} = -i\frac{\partial L}{\partial \partial_\tau \Theta_0} = -\pi gR^2 (\theta_0 + \tilde \theta_0) = -2 \pi gR^2 \theta_0.
$$
But when we add the additional term in the action we find that 
$$
P_0^{\alpha} = -\pi gR^2 \left( \theta_0 + \tilde \theta_0  - \alpha - \beta \right) = -2\pi gR^2(\theta_0 - \frac{\alpha}{2} -\frac{\beta}{2}),
$$
with some appropriate constants in front of $\alpha$ in $B$ that we won't care about because $\alpha \in \mathbb{R}$. The point is that when we include the boundary term, the Hamiltonian is shifted by $\alpha$, so in some sense, our operators $\theta_0^\alpha$ when we quantize with $B$ act in the same way as if we didn't insert it and instead acted with $\theta_0 + \alpha$. This makes a lot of since, since what we really did was to fuse a defect with the boundary associated with inserting a flat gauge field of the form $A = \alpha d\tau$ (up to constant factors). To really show this consider the momentum quantization condition.

If we try to quantize our Hilbert space we have a chunk first that is a free particle on a circle, with position $\Theta_0$ and momentum $P_0^\alpha = -2\pi g R^2 (\theta_0 - \frac{\alpha}{2} - \frac{\beta}{2})$. In this case we see that the momentum must be quantized since the particle is on a circle of radius $R$ thus any translation by $2\pi R$ must leave the states invariant, which means that $e^{2\pi i P_0^{\alpha}} = 1$ which implies that $P_0^{\alpha}\in \mathbb{Z}$ on some states, which finally means that $\theta_0^\alpha = \frac{n}{2\pi gR^2} +\frac{\alpha}{2} + \frac{\beta}{2}$ where $\theta_0 = \frac{n}{2\pi gR^2}$, which means that the zero modes are shifted but still quantized. Therefore we have here that 
$$
\theta(z,\bar z) = \frac{X_0}{R} - i(\theta_0 + \frac{\alpha}{2} + \frac{\beta}{2}) \log z\bar z +i\sum_{n\neq 0} \frac{\theta_n}{n} \left( z^{-n} + \bar z^{-n} \right).
$$
 A nicer way to see this is to recalculate $L_0$ In this case we have that
$$
\partial \theta = -i \sum_{n\in \mathbb{Z}} \left(\theta_n + \frac{\alpha}{2}\delta_{n0} + \frac{\beta}{2}\delta_{n0}\right)z^{-n-1} dz.
$$
Notice that this is exactly the same expression as we had but simply having a new $\theta_0$ since it is now shifted. Therefore we find that
$$
L_0 = \frac{1}{2\pi i}\int_{S^1} T(z) z dz = -gR^2i \int_{S^1}z^{-n-m-1}{:}\theta_n\theta_m{:} =  2\pi gR^2 \left(\theta_0 + \frac{\alpha}{2} + \frac{\beta}{2}\right)^2 + 4\pi gR^2\sum_{n>0} \theta_{n}\theta_{-n}.
$$
But now $\theta_0$ is not integer valued anymore! So the conformal weights are of the form
$$
h = 2\pi gR^2 \left(\frac{n}{2\pi g R^2} +\frac{\alpha}{2} + \frac{\beta}{2}\right)^2.
$$
Notice though that in our case we have two boundaries so if we have the same flux in both because the orientation is opposite we will find that $\alpha = -\beta$ so we would still be in the untwisted sector.

## No Boundary

As a quick way let's see something important for the compact Boson.  Using this expansion we find that
$$
\theta = \frac{X_{0}}{R} -i \theta_0 \log z -i \tilde \theta_0 \log \bar z + i\sum_{n\neq 0}\frac{1}{n}\left( \theta_n z^{-n} + \tilde \theta_{n} \bar z^{-n}\right)
$$
but if we impose that $\theta$ is a single valued function on the plane we have that
$$
\begin{align*}
\theta(\sigma=2\pi, \tau = 0) - \theta(\sigma=0, \tau = 0) = 2\pi n &&\implies&& - \theta_0 + \tilde \theta_0 = n \in \mathbb{Z},
\end{align*} 
$$
but also as we have seen the translation operator $e^{2\pi i R P_0^{\alpha}} = 1$ which implies that
$$
\theta_0 + \tilde \theta_0 + \alpha = \frac{m}{2\pi g R^2}, \ m\in \mathbb{Z}.
$$
Finally we can repackage them as so
$$
\begin{align*}
\theta_0 = \frac{m}{4\pi g R^2} - \frac{n}{2} - \frac{\alpha}{2} && \tilde \theta_0 = \frac{m}{4\pi g R^2} + \frac{n}{2} - \frac{\alpha}{2},
\end{align*}
$$
remember the $-\alpha$ appears if we turn on a flat gauge field. If we want it to single valued we have $\alpha = 0$. This is fantastic! We have a way to describe the momenta of the free boson in general. Moreover we have found all the possible conformal weights, up to an integer, since $L_0 = \frac{1}{2} (P_0^\alpha)^2 + N$, where $N$ is some number operator whatever. So we also now know all the twisted Hilbert spaces here! WOOOOHHHHOOOOOOO! (Ok not all, but still we know a lot).

One thing we haven't done yet is to figure out the canonical commutation of the modes of $\theta$. We can see that
$$
\langle \theta(z) \theta(w) \rangle = G(z,w),
$$
where $G(z,w)$ is the propagator obtained from the action written as
$$
S = \frac{1}{2} \int_{\Sigma^2}  \ast X(x) (g\delta(x-y) \Delta) X(y) ,
$$
the reason why this is done this way is to do saddle point on the path integral. Therefore we have that
$$
g\Delta G = \delta(z-w) \implies G(z,w) = -\frac{1}{4\pi g} \log(z-w)^2.
$$
Therefore we that
$$
\partial \theta(z) \partial \theta(w) \sim -\frac{1}{4\pi g R^2 (z-w)^2}.
$$
So finally, 
$$
[\theta_n,\theta_m] = \frac{1}{4\pi g R^2 (2\pi i)^2}\int_{S^1} \int_{S^1_{w}} \frac{z^nw^m}{(z-w)^2}dwdz = \frac{n}{4\pi g R^2} \delta_{n,-m}.
$$




## Boundary Entropy

One way to think about boundary conditions is "boundary entropy." This is a measure of how complex the boundary looks like that serves the role of the c-function when we flow along marginal deformations on the same theory. We often call it the $g$-function. Intuitively we expect it to be monotonic as the entropy changes monotonically as we perform an RG transformation which by definition makes the boundary fuzzier and fuzzier.

But these are words. How do we actually calculate this thing? We want an entropy so if we have a partition function $Z_\alpha$ associated to a boundary $\alpha$ we can define the boundary entropy $S_\alpha = \log Z_\alpha$ or some normalization of this. The most natural partition function to choose from is the disk partition function with the chosen boundary. So once we have that, we define $S_\alpha = \log g_\alpha$ which represents the finite terms in $Z_\alpha$. We call that $g_\alpha$ the g-function of the boundary. There is a nice formalism in which the precise normalization becomes unambiguous, but the idea won't change. In essence, this is the inner product with the unique cft vacuum and the state that corresponds to that insertion. 

The formalism behind this is the one of ishibashi states. Let's build this up real quick. As we have found earlier, primaries in this theory have conformal weights
$$
\begin{align*}
h = 2\pi g R^2\left( \frac{m}{4\pi g R^2} - \frac{n}{2} \right)^2  && \bar h = 2\pi g R^2 \left( \frac{m}{4\pi g R^2} + \frac{n}{2} \right)^2. 
\end{align*}
$$
Since we know how to use radial quantization so much, it would be nice to use it as a tool to find what the disk partition function should look like. The issue here is that the way we have been talking about the boundaries right now has the sphere oriented kinda awkwardly. One thing we could try is to do a coordinate transformation (which will simply end up being a rigid conformal map) such that we bring it into the equator like so
$$
w = \frac{z -i}{1 -iz}.
$$
In this new coordinates the boundary sits directly on the circle we have quantized and therefore should result to a state after radial quantization. For a boundary $\alpha$ we will call the corresponding boundary state $\phi_{\alpha}$. Now there are interesting things that are happening. One interesting thing is that this transformation produces no conformal anomaly since it is rigid, therefore the Schwartzian derivative (which is designed to measure how far away you are from being a Mobius transformation) vanishes. So the new stress tensor will be
$$
T'(w) = \left(\frac{dz}{dw}\right)^2 T(z) \approxeq L_n \frac{(iw+1)^{n+2}}{(w+i)^{n+6}}.
$$
The issue is that we can't use the Laurent expansion in the same place as $z$ because it doesn't converge in the $S^1$ we are responsible in. No matter we have an analytic expression for $T$ anyway, so we can just use it to derive a new Laurent series. There is another way to think about this business. That is using Ishibashi states.

### Ishibashi States

The main idea is that after we radially quantize we should see that for a boundary to be conformal $T(x) = \bar T(x)$ for $x\in \mathbb{R}$ which implies that on the state $\phi_\alpha$ corresponding to the boundary $\alpha$ it must be the case that
$$
\left(L_n - \bar L_{-n}\right) \phi_\alpha = 0.
$$
Now any twisted Hilbert space $H_\sigma$ for some TDL $\sigma$ (including the identity) has a decomposition into Virasoro modules (since $\sigma$ must commute with the Virasoro generators for it to be a TDL). Here we see something nice.

**<u>Proposition:</u>** The boundary state $\phi_a$ is an intertwiner of Virasoro representations.

***Proof:*** Assume that $V$ are highest weight Virasoro modules. For any $v\in V$ if $V$ is contained in $H$ we can see that $\langle v,\phi_a\rangle \in W$ where $W$ is another Virasoro module   if we use the inner product of $V$. And moreover we see that $\langle L_n v,\phi_a \rangle = \langle v, L_{-n}\phi_a \rangle = \bar L_{n} \langle v,\phi_a\rangle $, which means that it is a Virasoro equivariant map, between representations of different chiralities. In particular though, applying this for $L_0$ we see that $\phi_0$ maps a module with conformal weight $h$ to one with the same conformal weight! So it is an intertwiner.
$$
\begin{equation}\tag*{$\Box$}\end{equation}
$$
As a result, we have that it must be composed out of zero maps and isomorphisms of irreps. These isomorphisms are called **Ishibashi states.** In particular if $V$ is a Virasoro module such that $V\otimes \bar V$ is in the Hilbert space then there exists an anti-unitary isomorphism $U:V\to \bar V$ such that $Uv = \bar v$ where $v$ is the cyclic vector of $V$ and $\bar v$ the one of $\bar V$. We then call the ishibashi state $\psi_V$ (aka the representation of the identity map $V\to \bar V$ in the Hilbert space) the state
$$
\psi_V \coloneqq \sum_{u\in B(V)} u\otimes Uu,
$$
where $B(V)$ is an orthonormal basis of $V$. By the way this is unique up to an overall phase.

**<u>Lemma:</u>** A boundary state $\phi_a$ is given by 
$$
\phi_a = \sum_{V \in \text{Irr}H} g^V_a \psi_V,
$$
where $g_a^V \in \mathbb{C}$ and $\text{Irr}H$ is the collection of Virasoro modules $V$ that appear as $V\otimes \bar V$ in the Hilbert space $H$ (Aka the diagonal primaries). 

**<u>Corollary:</u>** The g-function $g_a = g_a^1$ for the identity module $1$.

Now we can start thinking about these Ishibashi states. By the way if we have a boundary condition that is invariant under a bigger chiral algebra (say $U(1)\times U(1)$) we can just replace every Virasoro reference there with the algebra and we can play exactly the same game. By the way the corollary above implies that $g_a = \langle v,\phi_a\rangle$.

Let's write the boundary states of our defects. 

### Boundary States

There is a conceptual shift to what we've done. We want to find a state in the bulk theory that acts as our boundary. Before when we worked this out we had a theory in a different manifold where we restricted the modes and thus found the boundary changing operators on that manifold. So if we want to impose the Dirichlet boundary condition $\alpha$ we want to find a state $\phi_\alpha$ such that for $|z|=1$
$$
\begin{align*}
\theta(z,\bar z) \phi_\alpha = \alpha \phi_\alpha \implies \left.\frac{\partial \theta}{\partial \sigma}\right|_{\tau = 0} \phi_\alpha = 0.
\end{align*}
$$
Notice that this condition looks like the Neumann one but the boundary here is along the unit circle! Ok moving on we can proceed by realizing that this implies
$$
\left(-iz\frac{\partial \theta}{\partial z} + i\bar z\frac{\partial \theta}{\partial \bar z}\right)\phi_\alpha = 0 \implies (\theta_n - \tilde \theta_{-n})\phi_\alpha = 0.
$$
for all nonzero $n$.  This is awesome because we already know how to calculate such a state. Let's quickly work out the commutation relations of $\theta_n$. Namely we have that 
$$
[\theta_n,\theta_{-n}] = \frac{n}{4\pi g R^2}.
$$
Therefore we can use this to figure out a solution. Let $H$ be the Harmonic oscillator Hilbert space for $\theta_n$ and $\bar H$ the one for $\tilde \theta_n$. We have that the creation and annihilation operators in $H\otimes \bar H$ are given by
$$
\begin{align*}
a = \sqrt{\frac{4\pi g R^2}{n}}\theta_n && \bar a = \sqrt{\frac{4\pi g R^2}{n}}\bar \theta_n.
\end{align*} 
$$
So we want to find a state such that it vanishes by $a - \bar a^\dagger$ and its conjugate. One way we could do that is by using a combination of creation and annihilation operators $f$ on the vacuum $v$ which would imply
$$
\begin{align*}
[ a - \bar a^\dagger, f] v = f \bar a^\dagger v && [ a^\dagger  - \bar a^, f] v = -f  a^\dagger v.
\end{align*}
$$
Now assume there exists a some function of creation and annihilation operators $X$ in the enveloping algebra such that $[a - \bar a^\dagger, X] = \bar a^\dagger$ as well as $[a^\dagger, X] = [\bar a^\dagger, X] = 0$. Then we can look for polynomials of the form $f(X)$ since they would have to satisfy
$$
[ a - \bar a^\dagger, f(X)] = f'(X) [ a - \bar a^\dagger, f(X)] = f'(X) \bar a^\dagger \implies f'(X) = f(X) \implies f(X) = e^{X}.
$$
(Notice the same $f(X)$ would satisfy the conjugate equation too). But does such an operator exist? We can pick $X = a^\dagger \bar a^\dagger$. Therefore our Dirichlet boundary state is given by
$$
\phi_\alpha = A\delta\left(\Theta_0-\alpha\right)\prod_{n=1}^{\infty} \exp\left[ \frac{4\pi gR^2}{n} \theta_{-n}\tilde \theta_{-n}\right]v
$$
where the first part is there because we want to fix the zero mode too (Notice that $f(-X)$ satisfies the Neumann boundary condition instead). A way we can write this is to use the commutation relations
$$
i =[\Theta_0,P_0] = 2g\pi R^2[\Theta_0, (\theta_0 + \tilde \theta_0)].
$$
Therefore we can write a delta function in terms of momentum eigenstates. In this case the momentum eigenstates are quantized and have the form $\psi_{m} = e^{im\Theta_0}v$ such that
$$
P_0 \psi_{m} = m \psi_m \implies (\theta_0 + \tilde \theta_0) \psi_m = \frac{m}{2\pi g R^2} \psi_m.
$$
As a result, we should be able to write the state $v_\alpha$, i.e. the one such that $\Theta_0 v_\alpha = \alpha v_\alpha$ to satisfy
$$
\langle v_\alpha, \psi_m \rangle = \langle e^{-im\Theta_0} v_\alpha,v \rangle = e^{im\alpha} \langle v_\alpha,v \rangle = \frac{e^{-i m\alpha}}{\sqrt{2\pi}},
$$
which directly implies 
$$
\delta(\Theta_0 - \alpha) = \frac{1}{\sqrt{2\pi}}\sum_{n \in \mathbb{Z}} e^{-in\alpha} e^{in\Theta_0},
$$
which will be useful in computation soon. The thing is that we haven't fixed the Neumann boundary condition. The reason is that we don't need to! For the 0 momentum flow we using $f(-X)$ fully specifies our state, and for the other ones we simply go to the twisted sector by one of the Wilson lines, therefore our modes would automatically satisfy the momentum condition. 

The issue is that we are missing an overall normalization for this. This is a bit subtle. So here we use a cool idea. We can pick an annulus. This was the really cool insight of Cardy. 



## Cardy Trick

Imagine a finite tube with two of these boundary states on either side and height $2\pi L$. The amplitude of this (aka the partition function) is given (in Euclidean signature) by
$$
Z_{\alpha \alpha}(L) =\langle \phi_\alpha,e^{-2\pi LH}\phi_\alpha\rangle.
$$
Now we should be able to map this to an annulus vial $z=e^{-iu}$ where $u = \sigma + i\tau$ the coordinates of the tube (we pick this because it maps the circle $\Im u = 0$ to the unit circle on the plane onto which we have quantized). But also map this to an upper half plane by a different trick that we will illustrate soon. The thing is, we know both what the upper half plane partition function should look like, as well as the partition function on this annulus. And since we are only doing conformal transformations the partition function should remain invariant. The point is that whatever the partition function in the upper half plane is, it will be a sum of characters, so we can use integrality to normalize this, and finally figure out what $\langle v,\phi_\alpha \rangle$ is.

> **<u>Note:</u> Why do we get a trace?** Consider the amplitude $\langle \phi, A \psi\rangle$. Then we can do the following $\sum_{n}\langle \psi,e_n \rangle \langle e_n,A\phi \rangle = \text{Tr\,}A\phi\psi^\dagger$. So we pulled out the trace, but it looks a bit different. The operator $\phi\psi^\dagger$ though is not as mysterious as we might have originally thought. In a QFT, if $A=e^{-LH}$ for some Hamiltonian, we can see that what we have effectively done is calculated the path integral over some combination of states with an appropriate choice of euclidean time. But we didn't have to pick that time. We could've picked anything! So since this is a cylinder, why don't we pick as our euclidean time $2\pi - \sigma$ which runs along the circle. Doing so we would evaluate the same path integral as a trace over a Hilbert space with a different boundary condition and a different time direction. Specifically we would find
> $$
> \text{Tr}_{\mathbb{H}} e^{-LH} \phi\psi^\dagger = \text{Tr}_{\mathbb{H}'} e^{-2\pi H'}, 
> $$
> where $H'$ is the Hamiltonian with the new time coordinate and $\mathbb{H}'$ contains the boundary conditions prescribed by $\phi, \psi$.

We will pick the map to the upper half plane such that along the height of the cylinder there is a line mapped onto (half of) the unit circle on the upper half plane. In this case the map 
$$
w = e^{\frac{\pi}{L}-\frac{u}{2L}},
$$
would do. On the Annulus (under the map $z=e^{-iu}$) the Hamiltonian vector field for our time evolution is given by
$$
X_{H} = \frac{\partial }{\partial \tau} = \frac{\partial u}{\partial \tau}\frac{\partial }{\partial u} + \frac{\partial \bar u}{\partial \tau} \frac{\partial }{\partial \bar u} = \frac{\partial }{\partial u} + \frac{\partial }{\partial \bar u},
$$
which implies that the Hamiltonian on the annulus is given by
$$
H_A = -\frac{1}{2\pi}\int_{0}^{2\pi} T_C(u) + \bar T_C(\bar u) d\sigma = \frac{1}{2\pi}\int_{0}^{2\pi} L_n e^{-inu} + \bar L_n e^{inu} - \frac{1}{12} du =  L_0 + \bar L_0 -\frac{1}{12},
$$
which we find because the stress tensor of the cylinder is given by $T_C(u) = -[z^2 T(z) - \frac{1}{24}]$ where $T = -g{:}\partial X \partial X{:}$ is the stress tensor on the plane. 

> **Notice!** In a CFT we denote the holomorphic part of the stress tensor $T(z) = -2\pi T_{zz}(z)$ in order to get charges via contour integration. 

On the other hand, on the upper half plane the stress tensor of the cylinder is given by $T_C(u) = \frac{1}{4L^2}\left[w^2T(w) - \frac{1}{24}\right]$. But now the Hamiltonian is different! The vector field for time evolution is
$$
X' = -2L\frac{\partial }{\partial \sigma} = -2L\frac{\partial w}{\partial \sigma}\frac{\partial }{\partial w} -2L \frac{\partial \bar w}{\partial \sigma} \frac{\partial }{\partial \bar w} = w\frac{\partial }{\partial w} + \bar w \frac{\partial }{\partial \bar w},
$$
which is the familiar dilation vector field which is cute. Let's now calculate whatever this new Hamiltonian in terms of the theory in the upper half plane
$$
H_{UHP}' =-\frac{1}{4L^2 (2\pi)}\int_{0}^{2\pi L} L_n e^{-\frac{i\tau}{2L} n} + L_{-n}e^{\frac{i\tau}{2L}n} - \frac{1}{12} d\tau = -\frac{1}{2L(2\pi L)} \int_{0}^{2\pi L} L_n e^{-\frac{i\tau n}{2L}} - \frac{1}{24} d\tau = -\frac{1}{2L}\left( L_0 - \frac{1}{24} \right).
$$


Now we can write our previous equations into stuff that we know! In particular we have that
$$
\langle \phi_{\alpha}, e^{-2\pi L (L_0 + \bar L_0 - \frac{1}{12})}\phi_\beta\rangle =  \langle \phi_{\alpha}, e^{-2\pi L H_A}\phi_\beta\rangle = \text{Tr}_{\mathbb{H}_{\alpha\beta}} e^{-2\pi H'_{UHP}} = \text{Tr}_{\mathbb{H}_{\alpha\beta}} e^{-\frac{\pi}{L} (L_0 -  \frac{1}{24})}.
$$
Notice that if we define a modulus $\tau = 2iL$ then we can take $q=e^{2\pi i \tau}$ and its S-transformed version $\tilde q = e^{\frac{2\pi }{i\tau}}$ and write this as
$$
\langle \phi_\alpha, q^{\frac{1}{2}(L_0 + \bar L_0 - \frac{c}{12})} \phi_{\beta}\rangle = \text{Tr}_{\mathbb{H}_{\alpha\beta}} \tilde q^{L_0 -  \frac{1}{24}},
$$
so we are one $S$ transform away from glory! In this case we know how to evaluate both of the traces with the exception that the left hand side is up to an overall constant that we will fix using this equation. 



## Dirichlet g-functions

We have everything ready so let's plug some stuff in. We know that the partition function of $\mathbb{H}_{\alpha\alpha}$ is spanned by the usual oscillator modes which will contribute an $\eta(-1/\tau)$ to the partition function, while the momenta are given by $\mathbb{Z}$. Now we need the conformal weights in this case are $2\pi g R^2 n^2$ for $n\in \mathbb{Z}$ so we have that 
$$
\text{Tr}_{\mathbb{H}_{\alpha\alpha}} \tilde q^{L_0 - \frac{c}{24}} = \frac{1}{\eta(\tilde q)} \sum_{n\in \mathbb{Z}} \tilde q^{2\pi gR^2 n^2}.
$$

where this is some Jacobi theta function. In particular we find that since 
$$
\theta_3(z\mid \tau) = \sum_{m\in \mathbb{Z}}e^{\pi i \tau n^2 + 2\pi i n z},
$$
then the trace is 
$$
\text{Tr}_{\mathbb{H}_{\alpha\alpha}} \tilde q^{L_0 - \frac{c}{24}} = \frac{1}{\eta(\tilde q)} \theta_{3}\left( \frac{4\pi gR^2}{-\tau} \right).
$$

> **<u>Note:</u>** Notice that the conformal weights we found are 4 times the chiral conformal weights of the free boson. The reason is that the boundary hilbert space is only comprised out of modes with even integer windings. We saw this when deriving everything since we imposed that the boson should be periodic at the endpoints of the boundary not after a full circle  (effectively doubling the winding).

Now its time to evaluate the inner product that we so desire. We will do it in tiny steps For notational convenience let's define
$$
D_n = \frac{4\pi gR^2}{n} \theta_{-n}\tilde \theta_{-n} \text{ and } D = \sum_{n=1}^{\infty} D_n.
$$
With the number operator $N = \sum_{m=1}^{\infty} N_m$ i.e. the one such that $[N_m,\theta_{-n}^k] = kn \theta_{-n}\delta_{nm} $ for positive $n$ we find that $[N_m,D_n] = 0$ if $n\neq m$ therefore we can see that
$$
\begin{align*}
e^{N}e^{D}v 
&= \prod_{m=1}^{\infty} e^{N_m}  \prod_{n=1}^{\infty} e^{D_n}v = \prod_{n=1}^{\infty} e^{N_n} e^{D_n}v \\
&= \prod_{n=1}^{\infty} \sum_{p=0}^{\infty}\sum_{q=0}^{\infty}\frac{1}{p!q!} N_n^q D_n^pv = \prod_{n=1}^{\infty} \sum_{p=0}^{\infty}\frac{(e^nD_n)^p}{p!} v\\
&= \prod_{n=1}^{\infty} e^{e^n D_n} v
\end{align*}
$$
So we can put these together to show
$$
\begin{align*}
\langle e^Dv,e^{-2\pi L (N+\bar N)} e^D v\rangle 
&= \langle e^Dv,\prod_{n=1}^{\infty}e^{q^{n}D_n} v\rangle\\
&= \langle v, \prod_{n=1}^{\infty}  e^{D_n^\dagger} e^{q^nD_n} v\rangle\\
&= \langle v, \prod_{n=1}^{\infty}\sum_{r=0}^{\infty}\sum_{s=0}^{\infty} \frac{q^{sn}}{r!s!} (D_n^\dagger)^r (D_n)^s v \rangle\\
&= \langle v, \prod_{n=1}^{\infty}\sum_{s=0}^{\infty} \frac{q^{sn}}{(s!)^2} (\bar a^\dagger a^\dagger)^s (a\bar a)^s v \rangle\\
&= \langle v, \prod_{n=1}^{\infty}\sum_{s=0}^{\infty} \frac{q^{sn}}{(s!)^2} s!s! v \rangle\\
&= \prod_{n=1}^{\infty}\sum_{s=0}^{\infty} q^{sn}= \prod_{n=1}^{\infty} \frac{1}{1-q^n} = q^{\frac{1}{24}} \eta(q)^{-1}.
\end{align*}
$$
Ok! We're getting there! Now we need the zero mode which can be found by evaluating the commutator $[L_0,\Theta_0]$. We know that 
$$
[\theta(\sigma, 0), \frac{\partial \theta}{\partial \tau}(\sigma',0)] = \frac{i}{gR^2} \delta(\sigma' - \sigma) \implies [\Theta_0, \theta_0 + \tilde \theta_0] = -\frac{1}{2\pi gR^2}.
$$
Assuming that $[\Theta_0, \theta_0 - \tilde \theta_0] = 0$ we have that $[\Theta_0,\theta_0] = [\Theta_0,\tilde \theta_0] = -\frac{1}{4\pi g R^2}$. Now we proceed with 
$$
[L_0, \Theta_0] = [2\pi gR^2 \theta_0^2,\Theta_0] = \theta_0 \implies [\bar L_0,\Theta_0] = \tilde \theta_0.
$$
Now we calculate the zero mode to be
$$
\frac{1}{2\pi}\sum_{m,n \in \mathbb{Z}} e^{-i(n-m)\alpha} \langle e^{im\Theta_0}v,e^{-2\pi L(L_0 + \bar L_0)} e^{in\Theta_0} v\rangle.
$$
Notice that $\psi_m = e^{im\Theta_0} v$ has the property that $\theta_0 \psi_m = -\frac{im}{4\pi gR^2}\psi_m \implies L_0 \psi_m=\frac{m^2}{8\pi gR^2} \psi_m$. Also notice that since $L_0$ is Hermitian $\langle \psi_m,\psi_n \rangle = \delta_{mn}$. So we find that  the zero mode contribution is 
$$
\frac{1}{2\pi} \sum_{m,n \in \mathbb{Z}} q^{\frac{m^2}{8\pi gR^2}} e^{-i(n-m) \alpha} \delta_{nm} = \frac{1}{2\pi} \sum_{m\in \mathbb{Z}} q^{\frac{m^2}{8\pi gR^2}},
$$
where this is some Jacobi theta function. In particular we find that 
$$
\theta_3(z\mid \tau) = \sum_{m\in \mathbb{Z}}e^{\pi i \tau n^2 + 2\pi i n z}.
$$
So in this case the zero mode contribution looks like
$$
\frac{1}{2\pi} \theta_3 \left(0; \frac{\tau }{4\pi gR^2}  \right).
$$
Putting everything together we have that
$$
\langle \phi_\alpha, q^{\frac{1}{2}(L_0 + \bar L_0 - \frac{1}{12}) }\phi_\alpha\rangle = \frac{A^2}{2\pi \eta(q)} \theta_3\left( \frac{\tau }{4\pi gR^2} \right) = \frac{1}{\eta(\tilde q)} \theta_{3}\left( \frac{4\pi gR^2}{-\tau} \right) = \text{Tr}_{\mathbb{H}_{\alpha\alpha}} \tilde q^{L_0 - \frac{c}{24}}.
$$
But we also know that $\theta_{3}(-\frac{1}{\tau}) = \sqrt{-i\tau} \theta_3(\tau)$ so we can find that 
$$
\frac{A^2}{2\pi \eta(q)} \sqrt{\frac{4\pi gR^2}{-i\tau}} \theta_3\left(\frac{4\pi gR^2}{-\tau}\right) = \frac{1}{\sqrt{-i\tau}\eta(q)} \theta_{3}\left( \frac{4\pi gR^2}{-\tau} \right)
$$
And therefore we see that
$$
A = \frac{\sqrt{2\pi}}{(4\pi g R^2)^{\frac{1}{4}}}.
$$
So now we are ready to find our $g$-function by simply calculating
$$
g_\alpha = \langle v,\phi_\alpha \rangle = A\langle v, \delta(\Theta_0 - \alpha) v\rangle = \frac{A}{\sqrt{2\pi}} \sum_{n\in \mathbb{Z}} e^{-in\alpha} \langle v, e^{in\Theta_0} v\rangle = \frac{A}{\sqrt{2\pi}} = (4\pi g R^2)^{-\frac{1}{4}}.
$$
AAAAAAAAAA! Ok cool. What is super interesting now, is that there is a special radius where $g_\alpha = 1$. In this case these Dirichlet defects have the chance to be topological defects in the unfolded theory (if it exists).

For the sake of completeness, where we to have 2 different boundaries $\alpha,\beta$ we would only change the zero mode so the calculation would read
$$
\sum_{m,n \in \mathbb{Z}} e^{-i(n\alpha - m\beta)} \langle e^{im\Theta_0}v,e^{-2\pi L(L_0 + \bar L_0)} e^{in\Theta_0} v\rangle = \sum_{m,n \in \mathbb{Z}} q^{\frac{m^2}{8\pi gR^2}} e^{-i(n\alpha -m\beta)} \delta_{nm} = \sum_{n\in \mathbb{Z}} q^{\frac{m^2}{8\pi gR^2}}e^{-in(\alpha-\beta)}.
$$
So the partition function would be
$$
Z_{\beta - \alpha}^{R}(q) \coloneqq \langle \phi_\beta,q^{\frac{1}{2}\left( L_0 + \bar L_0 - \frac{1}{12} \right)}\phi_\alpha \rangle=\frac{1}{\sqrt{4\pi g R^2} \ \eta(q)} \theta_3\left( \frac{\beta-\alpha}{2\pi} \middle| \frac{\tau}{4\pi g R^2} \right)
$$


## Neumann g-functions

Now that we have the Dirichlet g-functions we don't actually have to change things that much for the Neumann case. In the upper half plane we have already found that the conformal weights are simply shifted by $\alpha$ due to the topological Wilson line that we have inserted. In particular the conformal weights are $h = \frac{n^2}{2\pi gR^2}$ for $n\in \mathbb{Z}$.  So we have that
$$
\text{Tr}_{\mathbb{H}_{\alpha\alpha}} \tilde q^{L_0 - \frac{c}{24}} = \frac{1}{\eta(\tilde q)} \sum_{n\in \mathbb{Z}} \tilde q^{\frac{n^2}{2\pi g R^2}} = \frac{1}{\eta(\tilde q)}\theta_3\left( -\frac{1}{\pi g R^2 \tau} \right).
$$
> **<u>Note:</u>** Notice that the conformal weights we found here is also 4 times the chiral conformal weights of the free boson. The reason is the same. One way to get some intuition is to think of the free boson as a string. Putting a boundary condition is like fixing the endpoint (we will see later how Neumann is also fixing the endpoint of a "dual string"). If you fix the endpoint the string should 

The next ingredient on our list is the boundary state. The modes were derived above, therefore we have that the state should be given by
$$
\psi_\alpha = e^{-D} v = B\prod_{n=1}^{\infty}\exp\left[- \frac{4\pi gR^2}{n} \theta_{-n}\tilde \theta_{-n}\right] v,
$$
for some normalization constant $B$. However, one might ask, HEY! What happened with the zero mode? And you'd be right. In fact there is no way to have a state in the untwisted Hilbert space that has momentum other than $0$. In particular the Neumann boundary condition reads:
$$
\left. \frac{\partial \theta}{\partial \tau}\right|_{\tau=0} = 0,
$$
this is automatically satisfied by the state $\psi_\alpha$. We must be missing something. What we are missing is that there may be many field configurations that have this property. Let's examine the boundary term in this case. Plugging in $\theta$ we find that if the boundary is placed on $\tau=0$ then
$$
2\pi i g R^2 \alpha \int_{S^1} \left.\frac{\partial \theta}{\partial \sigma}\right|_{\tau=0} d\sigma = -4\pi^2 i g R^2 \alpha (\theta_0 - \tilde \theta_0) = 4\pi^2 i g R^2 \alpha w.
$$
So all this boundary term does if we place the boundary at a circle is to weight states by their winding number in the path integral. So we can build the Boundary state directly using the path integral with the boundary term inserted. Namely we will find that the "empty" state can be given as a sum of winding ground states. Namely for some boundary configuration $\hat \theta : \partial \Sigma \to S^1$ we have that the state $v$ (aka the zero mode) is given by 
$$
v(\hat\theta) = \sum_{w\in \mathbb{Z}}e^{4\pi^2 i g R^2 \alpha w}\int_{\theta_w |_{\partial \Sigma} = \hat \theta} \mathcal{D}\theta_w e^{-S(\theta_w)} = \sum_{w\in \mathbb{Z}}e^{4\pi^2 i g R^2 \alpha w} v_w,
$$
where $\theta_w$ is a field configuration with winding $w$ and $v_w$ is the lowest energy state with winding $w$, i.e. $-(\theta_0 -\tilde \theta_0)v_w = wv_w$.  

Doing so fixes the rest of our problems. So let's calculate the inner product between the states in the annulus. However the oscillator part will remain identical since we really didn't change anything. 
$$
\langle \psi_\alpha,q^{\frac{1}{2}\left( L_0 + \bar L_0 -\frac{1}{12} \right)} \psi_\alpha\rangle= \frac{B^2}{\eta(\tau)} \sum_{w,l\in \mathbb{Z}} \langle v_l ,q^{4\pi^2 i g R^2 \alpha(w-l) + \frac{\pi g R^2}{2} w^2 }v_w\rangle = \frac{B^2}{\eta(\tau)} \sum_{w\in \mathbb{Z}} q^{\frac{\pi g R^2 w^2}{2}}.
$$
As a result by equating both sides we find that
$$
\frac{B^2}{\eta(\tau)} \theta_3\left(  \pi gR^2 \tau\right) = \frac{1}{\eta(\tilde q)} \theta_3\left( -\frac{1}{\pi g R^2 \tau} \right) = \frac{\sqrt{-i\tau \pi gR^2}}{\sqrt{-i\tau}\eta(q)} \theta_3(\pi g R^2 \tau)  \implies B = (\pi g R^2)^{\frac{1}{4}}
$$

So we can now solve for the Neumann g-functions by 
$$
g_{\alpha} = \langle v_0,\psi_\alpha \rangle = (\pi gR^2)^{\frac{1}{4}}.
$$
YES! We are done! Notice that in the normalization where the Dirichlet defects have g-function 1, i.e. at $4\pi gR^2 = 1$ these ones have $\frac{1}{\sqrt{2}}$. 





# Interesting $\mathbb{Z}_2$'s

One thing we could have noticed above is that if the free Boson is diagonal with respect to the $\mathfrak{u}(1)$ chiral algebra. Let's derive the conformal weights carefully. The stress tensor is defined by
$$
T(z) = \sum_{n\in \mathbb{Z}} L_n z^{n-2} = -2\pi g {:}\partial X \partial X{:} (z).
$$
To extract $L_0$ we need to carry out
$$
L_0 = gi \int_{S^1} {:}\partial X \partial X{:} = 2\pi g R^2\, \theta_0 ^2 + N,
$$
where $N$ counts integer oscillator excitations as we have seen in the past. Therefore in the theory with no boundary, the conformal weights are given by
$$
\begin{align*}
h = 2\pi g \left( \frac{m}{4\pi g R} - \frac{nR}{2} \right)^2  && \bar h = 2\pi g \left( \frac{m}{4\pi g R} + \frac{nR}{2} \right)^2. 
\end{align*}
$$
We can now safely work out the partition function because each representation we have available here is the same. One thing that we see is that the total scaling dimension for a primary is given by
$$
\Delta_{m,n} = h + \bar h =\frac{m^2}{8\pi g R^2} + \frac{\pi gR^2}{2}  n^2.
$$
So they are all positive and exist in a pretty lattice. But there is something more happening here. We can interpret $n,m$ as magnetic and electric charges! The way we can see this clearly is to find out what we mean by electric and magnetic in this context first.

Notice that the free compact Boson has natural $U(1)$ action that shifts the origin of the circle we are embedding. Let's find its symmetry currents. The variations under such a translation are of the form $X + \epsilon$ for some constant $\epsilon$. Let's do it
$$
\frac{g}{2}\left.\frac{d}{d\epsilon}\right|_0\int_{\Sigma} d (X + \epsilon)\wedge \ast d(X+\epsilon) = EOM +g \int_{\partial \Sigma} \ast dX \implies J = \ast gdX = -ig (\partial X - \bar \partial X).
$$
Ok! We can calculate the electric charge for this current to be
$$
Q_e = \int_{\tau = 0} J = -gR \sum_{n\in \mathbb{Z}}\int_{S^1} \theta_n z^{-n-1}dz - \tilde \theta_n \bar z^{-n-1} d\bar z = 2\pi igR (\theta_0 + \tilde \theta_0) = \frac{m i}{R},
$$
One might freak out that the electric charge is not unitary, but remember that this is all done in Euclidean signature, if we wick rotate we would find $Q^{real}_e = iQ_e = m/R$ as expected. Similarly we can calculate the magnetic charge from the current $J_m=\ast J$ to be
$$
Q_m = \int_{\tau = 0} \ast J = -g\int_{S^1} dX = -2\pi g R n.
$$
Same thing here, but since $Q_m^{real} = -Q_m = 2\pi gRn$ we are still good! But yey, we have a symmetry over there. 



## T-Duality

The reason for doing all this business is to motivate $T$ duality which is the electric-magnetic exchange symmetry of the free boson. In other words what if we define a field $\tilde X$ such that $\tilde J_m^{real} = J_e^{real}$, where the real current is the one in Lorentzian signature. Anyway we are in 2D and we can definitely do this since both are one forms. Turns out this is amazingly awesome because of what $\tilde X$ implies.
$$
\tilde J_m^{real} = -\tilde J_m = g \partial \tilde X +g \bar \partial \tilde X = g \partial X - g \bar \partial X = iJ_{e} = J^{real}_{e} \implies \begin{cases}
\partial \tilde X = \partial X = \ast i\partial X\\
\bar \partial \tilde X = -\bar \partial X = \ast i\bar \partial X.
\end{cases}
$$
 Now all we really know is this relation. But we can see that this field will have magnetic charge $\frac{m}{R}$ and electric charge $2\pi g R n $ for integers $n,m$. The incredible realization is that this is simply the original free boson at radius
$$
\tilde R = \frac{1}{2\pi g R}.
$$
The reason we can say it so casually is that the whole Hilbert space is defined by the representation of this affine $\mathfrak{u}(1)$, and under this exchange I just told you which representation to pick, there are no more free parameters. One interesting thing is that there is a self dual radius such that
$$
R^\ast = \frac{1}{2\pi g R^\ast} \implies R^\ast = \frac{1}{\sqrt{2\pi g}} = \sqrt{\alpha'}.
$$
There are mostly two string theory normalization conventions. One is $R^\ast = \frac{1}{\sqrt 2}$ and the other is $R^\ast = \sqrt{2}$. It doesn't matter which one we pick, but think $g=1/\pi$ is particularly nice. The reason this might be interesting is because we can perform T-Duality while we have a boundary. In that case we will see that the boundary goes from Neumann to Dirichlet and vice versa. In fact it is quite straightforward to see. 

If we explore $T$-duality we can write the new field further. In particular since $\partial \tilde X = \partial X \implies \frac{\partial \tilde X_L}{\partial z} dz = \frac{\partial X_L}{\partial z} dz \implies \tilde X_L = X_L$ and similarly $\tilde X_R = - X_R$. In terms of the normalized field $\theta$ we have that
$$
\tilde \theta = \tilde \theta_L + \tilde \theta_R = \frac{\tilde X_L}{\tilde R} + \frac{\tilde X_R}{\tilde R} =2\pi g R \left( X_L - X_R \right) = 2\pi g R^2 (\theta_L - \theta_R) = 2 R (X_L - X_R),
$$
where in the last step we used a nice normalization $g = \pi ^{-1}$. Anyway, the point here really is that the field $\tilde \theta$ is a perfectly good field we can write down in the Boson with radius $R$ even though it describes a boson with radius $\tilde R$. In fact it is linearly independent from field $\theta$ and enjoys its own symmetry action. In some sense since we can rotate the left and right chiral parts independently by $U(1)$, i.e. shift the circle by a phase, then we can think that we have one $U(1)$ associated with $\theta$ and one with $\tilde \theta$ (even though our mode description might suggest otherwise). The real thing is that we have found that the free boson has a symmetry $U(1)\times U(1)$. 

One last thing, is that we can write $T$-duality in this description as $\theta \mapsto \tilde \theta, \tilde \theta \mapsto \theta$, which automatically takes care of the radius thing. 



## Charge Conjugation

We saw that the charges under the currents $J_e$ and $J_m$ are practically integers. So doing a transformation $J_e' = -J_e$ also won't change  anything. What that would imply is that $X \mapsto -X$ under this symmetry action. This is a $\mathbb{Z}_2$ action called charge conjugation that has other super interesting consequences. First of all we have found a symmetry of the form $(U(1)\times U(1))\rtimes \mathbb{Z}_2$.

One pretty nifty thing is that we can gauge this one. Before we do so though let's examine what it means intuitively. On the circle flipping the sign of the phase means that we traverse it in the opposite orientation. So charge conjugation is orientation reversal of the map that places $\Sigma$ onto $S^1$. This is far more intuitive. At its core, means that when gauging this we are considering maps that are invariant under flipping the orientation which may include ones that were not oriented to begin with.

There is a string intuition here which is that charge conjugation flips the orientation. It is also not surprising, what we are flipping is in fact, the electric (and magnetic) charge which corresponds to the transformation that rotates us on the circle, so if we flip its sign we will rotate the other way. 

Also we have an interesting conjugation matrix that simply flips $(n,m)\mapsto (-n,-m)$. Since all the numbers appear square I'd be curious to see if you can write down a modular invariant for the free boson such that this charge conjugation thing flips only part of that. That probably is not an automorphism of the algebra.



# Gauging

Charge conjugation or orientation revelrsal can be gauged. We do so in the usual two step process of including out twisted sectors and then projecting out states that are not invariant under the gauge group. Let's first have a look at the kind of configurations we will include. In particular we want configurations such that 
$$
\theta(\sigma + 2\pi) = -\theta(\sigma) + 2\pi k,
$$
for some $k\in \mathbb{Z}$. Notice however that $\theta(\sigma + 4\pi) = -\theta(\sigma + 2\pi) + 2\pi k = \theta(\sigma)$ which implies that there is no winding number as a degree of freedom for this boson! This is super interesting for our purposes since we can talk about the twisted states simply by $\theta(\sigma + 2\pi) = -\theta(\sigma)$. One way we can impose this is by modifying the parallel transport of the free boson. In other words introducing a flat gauge field  $A$ such that the corresponding connection has holonomy $-1$. In particular we find that
$$
d_{A} \theta = d\theta + A\theta,
$$
such that
$$
-1 = e^{\int_{\tau = t} A}  \implies A = \frac{i}{2} d\sigma.
$$
Now we have that the action on the twisted sector is
$$
S^{T} = \frac{g}{2}\int_{\Sigma} d_A X \wedge \ast d_A X,
$$
with equations of motion of the form
$$
0=d_A \ast d_A X = d_A (\ast dX + \ast XA) = d\ast dX + 2 A \wedge \ast dX + XA\wedge \ast A.
$$
In complex coordinates this becomes what we had before, but with the insertion of this $A$. Notice that in the sphere $A = -\frac{dz}{4z} + \frac{d\bar z}{4\bar z}$ so we see that we can modify the Dulbeault operators  to $\partial_A = \partial - \frac{dz}{4z}$ and $\bar \partial_A = \bar \partial + \frac{d\bar z}{4z}$. What this really shows intuitively is that the solutions that satisfy this are no longer holomophic. Which is to be expected because $\theta$ itself seems to be having a brunch cut in order to satisfy that periodicity. Now we could proceed in two ways: (a) continue quantization directly for our new equation of motion $\partial_A \bar \partial_A \theta = 0$, or we can impose the periodicity in $\theta$ directly in terms of modes. For variety in presentation let's do the second one (enen though they are functionally the same).

If we want $\theta(\sigma + 2\pi) = -\theta(\sigma)$ we can no longer use the mode expansion above. In fact we see that $\partial \theta(\sigma + 2\pi) = -\partial \theta(\sigma)$. This can be easily fixed by
$$
\begin{align*}
\partial \theta^{\sigma} = -i\sum_{n\in \mathbb{Z}} \theta_n^{\sigma} z^{-n-1-\frac{1}{2}}dz && \bar \partial \theta = -i\sum_{n\in \mathbb{Z}} \tilde \theta_n^{\sigma} \bar z^{-n-1-\frac{1}{2}}dz,
\end{align*}
$$
Notice that these mode expansions have the right monodromy conditions. By the way many people adopt the notation where we sum $n\in\mathbb{Z}+\frac{1}{2}$ and call the new $\theta_n$ *half-modes*. This is such a nice notation because it makes the expressions in the untwisted sector really match the ones in the twisted sector. We will use this soon, but for now we have that the full, integrated field must be of the form
$$
\theta^{\sigma}(z,\bar z) = \Theta + i\sum_{n\in \mathbb{Z}}  \frac{\theta_n^{\sigma}}{n +\frac{1}{2}} z^{-n-\frac{1}{2}} + \frac{\tilde \theta_n^{\sigma}}{n + \frac{1}{2}} \bar z^{-n-\frac{1}{2}},
$$
where the question remains, what is the point $\Theta$ turns out there isn't that many things it can be. If we impose our boundary conditions
$$
\theta^{\sigma}(\sigma = 2\pi) = \theta^{\sigma}(\sigma = 0) + 2\pi k \implies \Theta = -\Theta + 2\pi k \implies \Theta = \pi k.
$$
But since $\Theta \sim \Theta + 2\pi k$ we have that $\Theta \in \{0,\pi\}$. So these are the two subsectors of the twisted sector. And more importantly notice that there is no zero mode unlike the untwisted case. This is the sense in which the twisted sector is nicer than the untwisted. One interesting thing is that these modes commute differently.
$$
\begin{align*}
[\theta_n^{\sigma},\theta_m^{\sigma}] &= \frac{1}{(2\pi i)^2}\int_{S^1} dz \int_{S^1} dw\, z^{n+\frac{1}{2} - 1} w^{m +\frac{1}{2} - 1}\partial \theta^{\sigma}(z)\partial \theta^{\sigma}(w) \\
&= -\frac{4\pi g R^2}{(2\pi i)^2} \int_{S^1}dz \int_{S^1_z}dw \, \frac{z^{n-\frac{1}{2}}w^{m-\frac{1}{2}}(z+w)}{2\sqrt{zw} (z-w)^2} \\
&= 4\pi gR^2\left(n-\frac{1}{2}\right) \delta_{n+m,1}.
\end{align*}
$$
This looks ugly until we use the notation $n = k+\frac{1}{2}$ where $k \in \mathbb{Z} + \frac{1}{2}$. Now we can use the half integer modes $\theta_k = \theta^{\sigma}_{k+\frac{1}{2}}$ To write 
$$
[\theta_{n},\theta_m] = [\theta_{n+\frac{1}{2}}^{\sigma},\theta_{m+\frac{1}{2}}^{\sigma}] = 4\pi gR^2 n \delta_{n+m,0},
$$
which is the same commutation relation we derived in the integer modes. This is also why the notation with half-integers is super convenient.

A very good reason why the twisted sector is not nicer than the untwisted though is the fact that it has a degenerate vacuum that is not even conformally invariant (so by vacuum I really mean the lowest energy state here). 

One way to do this is as follows. We can define a cylinder with perimeter $4\pi$ instead of $2\pi$. On that bigger cylinder we will define
$$
\hat X(\sigma) = 
\begin{cases}
X(\sigma), & \sigma \in [0,2\pi)\\
-X(\sigma - 2\pi), & \sigma \in [2\pi,4\pi),
\end{cases}
$$
where $X$ is the twisted boson. What we can see is that this field is still a free boson and it is continuous, but this time it's monodromy condition is that 
$$
\hat X(\sigma + 4\pi) = X(\sigma + 2\pi + 2\pi) = X(\sigma) +2\pi k = \hat X(\sigma) + 2\pi k,
$$
which is the untwisted boson! So we can find the stress tensor on the twisted sector by yanking it from the untwisted one. Notice that the inverse of the map is $X(\sigma) = \frac{1}{2}\left[\hat X(\sigma) - \hat X(\sigma + 2\pi)\right]$. If we use the map $w=e^{\frac{-i\sigma + \tau}{2}}$ to map to the sphere from the doubled cylinder to the sphere,
$$
X(w) = \frac{1}{2}\left[\hat X(w) - \hat X(-w)\right],
$$
which we can then use to see that first $w = \sqrt{z}$ and more precisely that we now have a pullback. which further implies that the classical stress tensor is going to be
$$
T(w) = -2\pi g \partial X \partial X = -2\pi g \frac{1}{2}\left[ \partial \hat X^+\partial \hat X^+ + 2 \partial \hat X^+\partial \hat X^- + \partial \hat X^-\partial \hat X^- \right].
$$
Since the propagator is given by 
$$
\partial \hat X(w) \partial \hat X(w') \sim -\frac{1}{4\pi g(w-w')^2},
$$
then the singularity we want to remove is given by
$$
-2\pi g\langle \partial X(w) \partial X(w') \rangle =\frac{1}{2(w-w')^2} + \frac{1}{2(w+w')^2}.
$$
As a result there is a singularity of the form $\frac{1}{8w^2}$ that we can't get rid of! So we keep it and take the pullback anyway. So in terms of free boson modes we can write
$$
T(w) = \left( L_n + \frac{\delta_{n,0}}{8}\right)w^{-n-2}
$$
This means in particular that under the map $w= \sqrt{z}$ we have that we should add the contributions by both branches to obtain 
$$
T(z) = \frac{1}{4z} \left(T(w) + T(-w)\right) = \frac{1 +(-1)^{n }}{4}  \left( L_{n} + \frac{\delta_{n,0}}{8}\right) z^{-\frac{n}{2} -2} = \left(\frac{ L_{2n}}{2} + \frac{\delta_{2n,0}}{16}\right) z^{-n-2}.
$$
So we can finally derive the $L_n^{\sigma}$ in the twisted sector to be
$$
L_n^{\sigma} = \frac{L_{2n}}{2} + \frac{\delta_{n,0}}{16}.
$$
By the way if we use the nice notation where we take half integer stuff we find that $L_{k} = \frac{L_{2k-1}}{2} + \frac{\delta_{k,\frac{1}{2}}}{16}$. This means that what we would call $L_0^\sigma$ or simply $L_{\frac{1}{2}} = \frac{1}{2} L_0 + \frac{1}{16}$ can give us the new conformal weights of the primaries in the twisted sector which, more importantly, means that they are half the weights of the untwisted sector plus this $\frac{1}{16}$ thing. This means that our "vacuum" is not conformally invariant, since it picks up factors under scalings and whatnot. In fact $\frac{1}{16}$ is the smallest conformal weight one can write in the twisted sector, and we have seen there are 2 such states: corresponding to combinations where $\Theta \in \{0,\pi\}$.

To gauge, we simply have to project to states that are invariant under charge conjugation. The charge conjugation action does the same thing in the twisted sector so we see that $\theta_{n} \mapsto -\theta_n$ and so for $\tilde \theta_n$. So orbifold states from the twisted and untwisted sectors are going to be oscillator excitations that have even numbers of $\theta_n$ generators where $n \in \frac{1}{2}\mathbb{Z}$. For now this will be enough to start playing around.

This is something interesting. Such configurations allow you to flip the orientation of the circle at any time. In other words these are maps from $\Sigma$ to the $\mathbb{Z}_2$ quotient of $S^1$ obtained by the map that takes $e^{i\theta} \mapsto -e^{i\theta}$. These maps are all well defined and they will serve our intuition well.  



## The twisted sector in detail

We can study the twisted sector by realizing that each path that satisfies $\theta(\sigma + 2\pi) = - \theta(\sigma) + 2k\pi$ must also satisfy $\theta(\sigma + 4\pi) = \theta(\sigma)$. In other words each field configuration on the twisted sector can be expanded as a special field configuration in the vacuum module of a boson living on a sphere (or cylinder or whatever) that has twice the radius. Reparameterizing the so that everything has radius 1 we get that
$$
S(\theta) = 2gR^2 \int_{\Sigma} d\theta \wedge \ast d\theta,
$$
meaning that our radius $R' = 2R$ is larger. This will be helpful later as all conformal weights will be  restricted by half as we saw earlier. In particular in terms of modes this will have
$$
\theta(z,\bar z) = \Theta - i\sum_{n\in 2\mathbb{Z}+1} \frac{1}{n} \left( \theta_n z^{-n} + \tilde \theta_n \bar z^{-n} \right),
$$
where we have gotten rid of the winding modes (the $\log$ terms) and have restricted to the odd modes so that this satisfies $\theta(\sigma + \pi) = -\theta(\sigma) + 2\pi k$. The same equation implies that $\Theta = 2\pi k$. However, unlike the case where the boson was free, and there was a U(1) translation symmetry going on, $\Theta$ is no longer independent from the oscillators $\theta_n$, forcing periodic boundary conditions, i.e. $\theta \sim \theta +2k\pi$ (added as functions not per point this time) relates the two. In particular if we define the vacuum state as the one that is annihilated by all positive modes, we see that there are only two options for $\Theta$ that satisfy the boundary conditions. These are $0,\pi$ as expected. So there are two different, isomorphic sectors of our theory, built on top of these two states using odd free boson modes. Note that what we did was to explicitly break the U(1) symmetry into a $\mathbb{Z}_2$ through our boundary conditions, so the Goldstone mode is no longer there. 

One interesting question we can ask is if there's a meaning of T duality in this description since with these boundary conditions, there are no electric and magnetic currents to exchange. However, nothing stops us from writing a dual field description $\phi = 2\pi gR'^2 (\theta_L - \theta_R)$ which would have modes
$$
\phi = \Phi -2\pi gR'^2 i\sum_{n\in 2\mathbb{Z}+1} \frac{1}{n} \left( \theta_n z^{-n} - \tilde \theta_n \bar z ^{-n}\right).
$$
We also notice that $\Phi = 2\pi gR'^2 (\Theta_L - \Theta_R)$, while $\Theta = \Theta_L + \Theta_R$, and that both have to have eigenvalues $0,\pi$ since both of them are descriptions of a free boson at that radius. Yet, it is not clear in this description why 



## Boundary states in the orbifold

It would be interesting to characterize boundary states in the orbifold the same way we did in the untwisted sector. We have seen how we can define the dual field $\tilde\theta = 2\pi g R^2 (\theta_L - \theta_R)$. One quick thing we can notice is that in the presence of a Neumann boundary parameterized by $\alpha$ with boundary state $\psi_\alpha$ we have
$$
\tilde \theta(\tau = 0) \psi_\alpha = [\tilde \Theta_0 - 2\pi g R^2 (\theta_0 + \tilde \theta_0)] \sum_{w\in \mathbb{Z}}e^{4\pi^2 i g R^2 \alpha w} v_w =  \sum_{w \in w} \tilde \Theta_0 e^{4\pi^2 gR^2 \alpha w} v_w.
$$
Since $\tilde \Theta_0$ is the "position operator" conjugate to the winding momentum, we see that the state $\psi_\alpha$ is an eigenstate of $\tilde \theta(\tau=0)$. Under an appropriate redefinition of $\alpha$ we can find it such that
$$
\tilde \theta(\tau=0) \psi_\alpha = \alpha \psi_\alpha.
$$
In other words, while Dirichlet boundary conditions set $\theta$ on the boundary, Neumann ones set $\tilde \theta$. This gives very nice intuition on the exchange of the boundaries under T-duality. 

Notice that under charge conjugation the field $\theta\mapsto -\theta$ and so does $\tilde \theta$. This means, naively, that with the exception of the boundary conditions with $\alpha = 0$ the remaining boundary states are not invariant under conjugation. One thing we notice on the oscillator part of the modes is that it is an operator made out of even products of $\theta_n$, so the oscillator part would survive the orbifold projection. So the only part that us a problem is the zero mode. This means that for a boundary state (Neumann or Dirichlet) $\phi_\alpha$, the state
$$
\phi_{\alpha}^\sigma \coloneqq \phi_\alpha - \phi_{-\alpha},
$$
is a valid boundary state in the orbifold, with the exception of $\alpha = 0$ and $\alpha = \pi$. The reason is that $\pi = 2\pi -\pi$ so these points are already identified, thus the states $\phi_{\pi} = \phi_{-\pi}$. This is not the only problem. The second issue (the consistency on the circle, aka Cardy's condition) breaks down. Intuitively, this inner product is going to be obtained only via states that are oriented. But in the orbifold there might be more states that set the field  to a specific value even if they don't have a fixed orientation. So if we were to be careful we would need to redo our computations. However, we already know a bunch of things. For example, it suffices to calculate Dirichlet boundary conditions since the remaining ones will be related under $T$-duality. We also know how to construct the boundary states using squeeze states, so this time it shouldn't be that big of a problem.



## Twisted Ishibashi States

Before we calculated the untwisted ishibashi states to be
$$
\psi_{h} = \prod_{n>0}^{\infty} \exp\left[ \frac{4\pi gR^2}{n} \theta_{-n}\tilde \theta_{-n}\right]v_n,
$$
where $v_n$ is the primary with conformal weight $(h,\bar h) = \pi gR^2 \left( n^2,(-n)^2 \right)$. Similarly we found that the rest of the ishibashi states for the modules with $(h,\bar h) = \frac{(m^2,m^2)}{8\pi gR^2}$ are given by the same thing with a negative sign in the exponent. Similarly we can calculate the ishibashi states of the twisted sectors to have exactly the same form, but with the half integer $\theta_n$. What is particularly interesting though is that there are some differences on the state to which we apply it. 

In the twisted sector there are two "vacuum" states, i.e. states that are annihilated by all positive modes. One that has $\Theta v_{0} = 0$ and one with $\Theta v_{\pi} = \pi v_{\pi}$. We can further see that there are two more states such that $\tilde \Theta$ is $0,\pi$ we can call these states $\tilde v_{0,\pi}$.

We have seen that there is no zero mode here so there can't be any more Ishibashi states. So it looks like there are only 4 ishibashi states on the twisted sector! Notice these are not the Virasoro Ishibashi states these are the ones for the bigger $u(1)$ Kac-Moody. In particular there are Kac-moody descendant that are Virasoro primaries for each of these states. That is given by $u_{\alpha}\coloneqq \theta_{-\frac{1}{2}}\tilde \theta_{-\frac{1}{2}} v_{\alpha}$ for all the states $v_\alpha$. These also survive in the orbifold

 Now what's important to notice is that the ishibashi states corresponding to $v_\pi$ and $v_{0}$ are also invariant under the projection since we have identified the points $\text{mod } 2\pi$. Now the question though is weather these can be used to build boundary states in the orbifold.

Intuitively, if we fix $\theta$ to be $\alpha \in (0,\pi)$ at some point, we will see no twisted sector states since there aren't any eigenstates of $\Theta$ with that as an eigenvalue, so the states we wrote before satisfy Cardy's condition and are normalized. But fixing $\alpha \in \{0,\pi\}$ we can have contributions from twisted sectors. There is only 1 ishibashi state that we can add and because it belongs in a different sector we can fix its normalization using Cardy's constraints. If we label $\phi_\alpha, \psi_\alpha$ the Dirichlet and Neumann boundary states respectively in the untwisted sector, and similarly $\phi_\alpha^\sigma, \psi_\alpha^\sigma$ the 8 ishibashi states in the twisted sector with $\phi_\alpha^+$ being the one corresponding to $v_\alpha$ and so on, we have that the boundary conditions in the orbifold are

| Neumann                                          |                                                              | Dirichlet                                   |                                                              |
| ------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------- | ------------------------------------------------------------ |
| $\hat \phi_\alpha, \ \alpha \in (0,\pi)$         | $\hat \phi_\alpha \propto \phi_\alpha + \phi_{-\alpha}$      | $\psi_\alpha, \ \alpha \in (0,\pi)$         | $\hat \psi_\alpha \propto \psi_\alpha + \psi_{-\alpha}$      |
| $\hat \phi_\alpha^{\pm}, \ \alpha \in \{0,\pi\}$ | $\hat \phi_\alpha^{\pm} \propto  \phi_\alpha + \phi_\alpha^\pm$ | $\psi_\alpha^{\pm}, \ \alpha \in \{0,\pi\}$ | $\hat \psi_\alpha^{\pm} \propto \psi_\alpha+ \psi_\alpha^{\pm}$ |

The reason for the proportionality symbol is that these states need to be appropriately normalized to satisfy Cardy's condition on the orbifold (I also feel like I should've switched the pluses and minus signs because the weight of the $+$ is less than of the minus but it's fineeeeee). 



## Boundary Partition Functions

Let's actually calculate our partition functions. Say we pick a couple of Dirichlet conditions $\hat \phi_a = A(\phi_a + \phi_{-a})$ then their partition functions are given by
$$
Z_{ab}(q) = A^2\langle \phi_a, q^{\frac{1}{2}H}\phi_a\rangle + 2 A^2\langle \phi_{-a}, q^{\frac{1}{2}H}\phi_a\rangle + A^2\langle \phi_{-\alpha}, q^{\frac{1}{2}H}\phi_{-\alpha}\rangle = 2 A^2\left[Z_{0}^{R}(q) + Z_{2\alpha}^{R}(q) \right].
$$
where $H=L_0 + \bar L_0 - \frac{1}{12}$. Now we can immediately solve for $A$ by using integrality. If we write the $q$ expansion of this, the coefficient of the first term must be $1$. The first term comes from only the $Z_0^R$ part since the other one has a nontrivial phase attached to it. As a result we see that $A = 2^{-\frac{1}{2}}$, which implies that the $g$ function of this state is reduced by that factor giving
$$
\hat g_a = \frac{1}{\sqrt{2}} \langle v, \phi_a + \phi_{-a}\rangle = \frac{g_a + g_{-a}}{\sqrt{2}}  = \sqrt{2}g_a = \sqrt{\frac{2}{\sqrt{4\pi gR^2}}}.
$$
Since the Neumann boundaries are Dirichlet boundaries in the $T$-dual theory we have also calculated those by accident. 

What about the special points? Well the only thing we need to calculate really is the partition function of the ishibashi states coming from the orbifold $\phi_a^{\pm}$. We employ the same tactic but now it's almost easier since there is no zero mode! Therefore we find
$$
\langle \phi_a^{+}, q^{\frac{1}{2}H} \phi_a^{+}\rangle = q^{\frac{1}{48}} \prod_{n=0}^{\infty}\frac{1}{1-\sqrt{q}^{n+\frac{1}{2}}} = \sqrt{\frac{\eta(\sqrt{q})}{\theta_4(\sqrt{q})}} = \sqrt{\frac{\eta(\tilde q^2)}{\theta_2(\tilde q^2)}}.
$$
where this time $H = L_0^\sigma + \bar L_0^{\sigma} - \frac{1}{12} = \frac{1}{2}(L_{0}+\bar L_{0}) + \frac{1}{24}$. To be clear on the vacuum state $L_0v_{0} = L_0 v_{\pi} = 0$, so this is just a sum of the number operators in the twisted sector. Ok! So we are done. I mean we can put them all together but it won't matter much. because there are a couple of interesting observations. There is a radius where $\hat g_a = 1$ this is at $R = \frac{1}{\sqrt{\pi g}}$ which is the $\text{Ising}^2$ CFT! I am realizing now that I have flipped which defects are the Neumann defects and which are the Dirichlet but this doesn't matter for our discussion.



## Orbifold g-functions

To find their $g$-functions we can do so via integrality constraints using Cardy's constraint. Let's start with the boundary states that do not include any of the twisted sector contributions. But check something out that is so cool! A nontrivial fact if you may. We have normalizied the ishibashi states such that if $\psi_V$ is the ishibahsi state associated to irreducible module $V$ we have that
$$
\langle \psi_V,q^{\frac{1}{2}\left( L_0 + \bar L_0 -\frac{c}{12} \right)} \psi_{V}\rangle = \chi_{V}(q).
$$
 Therefore for any boundary state $\phi = A\sum_{i} \phi_i \psi_i$ where $\phi_i \in \mathbb{C}$ are coefficients for the ishibashi state corresponding to the irredicuble module $i$ and $A$ is some unknown overall normalization constant. Now what happens is that the same boundary state exists in the orbifold (for some combinations) perhaps under a different normalization that is fixed by cardy's condition. In particular assume that $H_{\phi\phi} = \bigoplus_{i} n_ii$ for some collection of representations. Therefore we have 
$$
|A|^2\sum_{i} |\phi_i|^2 \chi_i(q) = \sum_{i} n_i\chi_i(\tilde q).
$$
We also know that $n_1 = 1$ because of integrality. Therefore we can see that 
$$
|A|^2 \sum_{i} |\phi_i|^2 S_{i1} = 1 \implies |A| =\frac{1}{\sqrt{\sum_{i} |\phi_i|^2 S_{i1}}}.
$$
But BUT WAIT! We don't have to calculate it! We have that $\sum_{i}S_{i1} = 1$ because the identity line must be transparent to everything and $S$ must be unitary.

> **<u>Digression:</u>** Some quick digression about the $S$ matrix. It has so many ways to build some intuition for, but here is an essential one that will guide this argument. We know that as $\tau \to i\infty$ the character $\chi_i(\tau) \to q^{h-\frac{c}{24}}$. This really means that the temperature becomes low. We see then that $\frac{\chi_i(\tau)}{\chi_1(\tau)} \to \delta_{i1}$. As a a result at low energies (unsurpisingly) the contributions of the vacuum character contribute to the partition function. However, the more interesting part is that the $S$ transform can relate the low temperature limit to the high temperature one like so
> $$
> \frac{\chi_i\left(-\frac{1}{\tau}\right)}{\chi_1(\tau)} = S_{ij} \frac{\chi_j(\tau)}{\chi_1(\tau)} \to S_{i1},
> $$
> what this really means is that $S_{i1}$, physically, encodes the high temperature behavior of character $\chi_i$. That's why we use this for the quantum dimension. 

Anyway what we can notice is that the orbifold boundaries at $R=\frac{1}{\sqrt{\pi g}}$ (i.e. at the $\text{Ising}^2$ CFT) satisfy some cool things. For example the partition function of $\text{Ising}$ is given by
$$
Z(q) = \frac{\theta_2(\tau) + \theta_3(\tau) + \theta_4(\tau)}{2\eta(\tau)}.
$$
Now notice that the Dirichlet defects for angle $\alpha$ have partition functions
$$
Z_\alpha(q) = \frac{1}{\sqrt{2} \ \eta(\tau)} \left[\theta_3\left( \frac{\alpha}{\pi} \middle| \frac{\tau}{4} \right) + \theta_3\left(\frac{\tau}{4} \right)\right]
$$
[This paper](https://arxiv.org/abs/1502.04603) has a collection of theta identities and its awesome. We also know that $2\theta_3(\tau) = \theta_3(\tau/4) + \theta_4(\tau/4)$, as well as $\theta_3(z + m + \frac{1}{2} | \tau) = \theta_4(z|\tau)$ for integer $m$. I will not write all of them out.



# Squaring Ising

Let's carefully write the dictionary between $\text{Ising}^2$ and the free boson orbifold. We will take this step by step trying to make some conventions explicit because I am so tired having to look this up every 5 days.

## Free Majorana Fermion

Let's use the convention $g=\frac{1}{2\pi}$ throughout this section. Then with some hindsight for consistency we can write the action of the free Majorana Fermion to be
$$
S[\psi] = \frac{1}{2\pi} \int_{\Sigma} \psi \bar \partial \psi + \bar \psi \partial \bar \psi.
$$
Then we continue with some exploration by calculating the two point function to be
$$
\langle \psi(x) \psi(y)\rangle = \frac{1}{x-y},
$$
hence the choice of normalization. Similarly the stress tensor is given by $T={:}\psi\partial\psi{:}$. The untwisted sector has 4 primary fields. The vacuum, $\psi,\bar\psi,$ and $\psi\bar\psi$. The twisted sector provides us with a couple of extra primaries $\sigma, \mu$ with dimensions $(\frac{1}{16},\frac{1}{16})$. They are separated by how fermion parity acts. Fermion parity is the symmetry that acts like $(-1)^{F}\psi = -\psi (-1)^{F}$ and $(-1)^{F}\bar \psi= - \bar \psi(-1)^{F}$. We can arbitrarily choose which one of $\sigma, \mu$ to fix under fermion parity so let's choose $\sigma$. In addition we know that the ope satisfies
$$
\psi(x)\sigma(y) \sim \frac{\mu(y)}{\sqrt{x-y}} + \cdots
$$
I think this is pretty much everything we need to start doing some calculations. These are well known results that can be found in Di Francesco.



## The Dirac Fermion

The Dirac Fermion is just two Majoranas. We can write the complex operator $\Psi= \frac{\psi_1 + i\psi_2}{\sqrt{2}}$, and $\bar\Psi=\frac{\bar\psi_1+i\bar\psi_2}{\sqrt{2}}$, which is the right normalization for the sum of the two actions to give the Dirac Fermion action. Now we can proceed. We notice that since each field is a complex number we can write them as $\Psi = {:}e^{i \phi}{:}$ and $\bar \Psi = {:}e^{-i\bar\phi}{:}$. But we would be wrong!

As written these things are spinor fields but commuting ones. For the Fermionic theory we need them to be anticommuting. The standard trick is to write 
$$
\bar \Psi = (-1)^{N} {:}e^{-i\bar\phi}{:} \qquad N = \frac{1}{2\pi i}\int_{S^1} \partial \phi,
$$
while keeping $\Psi$ the same as before. Now these two operators anticommute as expected. Now we can write down some stuff. Notice that classically the kinetic term gives
$$
\Psi^\dagger\bar \partial \Psi = i \bar \partial \phi,
$$
which is a total derivative. Therefore, if we try to naively write this theory as a Bosonic theory we get nothing. This shouldn't be surprising. We shouldn't expect to quantize Bosons and get fermions. Which is why **bosonization doesn't mean that fermions in 2D are bosons!**

## What is Bosonization then?

Here is what is going on. Notice that there is a cool operator hiding here and that is $\partial \phi$ and $\bar \partial \bar \phi$ which are simple currents. These two operators are "local" in the sense that they have local OPEs but more importantly their modes form two $\hat{\mathfrak{u}}(1)$ chiral algebras! With a little more digging we can find that this is the same chiral algebra as the one at the radius $R=2$ compact free boson as well as its orbifold (these theories have larger chiral algebras as well but this is besides the point). 

The idea is then that since these are symmetries of the Dirac Fermion, its Hilbert space is built by the same modules as the Hilbert space of the compact and orbifolded free bosons. All that could be different is how the modules are arranged within the "sectors" of the theory, but this can be achieved through discrete gauging since this would change the how the chiral modules are paired.

This means that if you give me an experiment to do with a free fermion in 2D I can tell you an experiment you can do with a free boson in 2D (either compact or orbifolded) such that you get the same answer. So what people refer to as the "Bosonized free Dirac fermion" is the compact boson theory that we can use to get every Fermionic observable. By no means these are the same theory. (Or I guess depending on what metaphysical interpretation you have about QFT you might disagree. The real point here is that you can't go and plug in $\Psi = e^{i\phi}$ in the Lagrangian and be like: SEEE? These theories are just a change of variables away!)

So if we had discovered compact bosons on the orbifold at the same time as on the circle, we would perhaps live in a world that says things like

> There are two Bosonizations of the free Dirac Fermion in 2D. One on the circle and one on its orbifold.

Instead, we live in a dark, miserable world where by Bosonization we mean the circle one. Anyway, thanks for coming to my TED talk.

## Gauging really is the way to go

Now, let's do something actually practical. We now want to answer the question, which boson theory can we build with the same affine $\hat{\mathfrak{u}}(1)$ modules? The quick answer is: figure out the level, i.e. the radius, and then there really are only two possible modular invariants. But, you say, I want a map between observables! I want to know which observables from the free boson end up being local and which end up being in twisted sectors. 

The tool that keeps track of this is discrete gauging. Turns out that if you gauge the Fermion parity of the full Dirac fermion you get to the circle boson, while if you gauge the fermion parity of each copy of Majoranas independently you get to the orbifold. Why? I am sure that there is a cute instructive way to visualize this using spin structures and how fermion parity helps you kill states that live in the orbifold or the circle, but to be honest, I am functioning with 4 hours of sleep so at some point I will probably maybe potentially write this down.

With the fermion parity operator we can now see that after gauging, if we write the stress tensor in terms of $\phi$ we will get the stress tensor of a free compact boson $\phi$ which is the entire point of introducing the change of variables in the first place. Here is a table with identifications

| Fermion                                                      | Boson                                                  | Notes                                                        |
| ------------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------------ |
| $\Psi$                                                       | ${:}e^{i\phi}{:}$                                      | $h=\tfrac12$; $h({:}e^{iq\phi}{:})=\tfrac{q^2}{2}$           |
| $\Psi^\dagger$                                               | ${:}e^{-i\phi}{:}$                                     |                                                              |
| $\bar\Psi$                                                   | $(-1)^{N}\,{:}e^{-i\bar\phi}{:}$                       | $(-1)^N$ ensures $\{\Psi,\bar\Psi\}=0$; sign of exponent is a convention |
| $\bar\Psi^\dagger$                                           | $(-1)^{N}\,{:}e^{i\bar\phi}{:}$                        |                                                              |
| $J={:}\Psi^\dagger\Psi{:}$                                   | $-i\partial\phi$                                       | there is some ordering convention. (i.e. point splitting)    |
| $\bar J={:}\bar\Psi^\dagger\bar\Psi{:}$                      | $i\bar\partial\bar\phi$                                | same ordering convention                                     |
| ${:}\Psi^\dagger\partial\Psi{:}$                             | $\tfrac12(\partial\phi)^2-\tfrac i2\partial^2\phi$     | from point-splitting                                         |
| ${:}\partial\Psi^\dagger\,\Psi{:}$                           | $-\tfrac12(\partial\phi)^2-\tfrac i2\partial^2\phi$    | from point-splitting                                         |
| $T_1+T_2=\tfrac12\big({:}\partial\Psi^\dagger\Psi{:}-{:}\Psi^\dagger\partial\Psi{:}\big)$ | $-\tfrac12(\partial\phi)^2$                            | $=-\tfrac12(\psi_1\partial\psi_1+\psi_2\partial\psi_2)$      |
| $T_1-T_2=-\tfrac12\big({:}\Psi\partial\Psi{:}+{:}\Psi^\dagger\partial\Psi^\dagger{:}\big)$ | $\tfrac12\big({:}e^{2i\phi}{:}+{:}e^{-2i\phi}{:}\big)$ | ${:}\Psi\partial\Psi{:}=-{:}e^{2i\phi}{:}$                   |
| $\psi_1\bar\psi_1+\psi_2\bar\psi_2=\Psi^\dagger\bar\Psi+\Psi\bar\Psi^\dagger$ | $\propto\cos(\phi+\bar\phi)$                           | Dirac mass; up to factors of $(-1)^N$ and normalization      |
| $X$ (field)                                                  | $\phi+\bar\phi$                                        | $\mathcal L=\frac{1}{8\pi}(\partial_\mu X)^2$; mass term is pure momentum |
| $\tilde X$ (dual)                                            | $\phi-\bar\phi$                                        | fermion number is winding of $X$                             |
| vector $U(1)$: $\Psi\to e^{i\alpha}\Psi,\ \bar\Psi\to e^{i\alpha}\bar\Psi$ | $\phi\to\phi+\alpha,\ \bar\phi\to\bar\phi-\alpha$      | shifts $\tilde X$                                            |
| axial $U(1)$: $\Psi\to e^{i\alpha}\Psi,\ \bar\Psi\to e^{-i\alpha}\bar\Psi$ | $\phi\to\phi+\alpha,\ \bar\phi\to\bar\phi+\alpha$      | shifts $X$                                                   |
| $C$: $\psi_2\to-\psi_2,\ \bar\psi_2\to-\bar\psi_2$           | $\phi\to-\phi,\ \bar\phi\to-\bar\phi$                  | orbifold $\mathbb Z_2$ (Ising² = circle$/C$)                 |
| left chiral shift                                            | $\phi\to\phi+\alpha,\ \bar\phi\to\bar\phi$             | combination of the two $U(1)$s                               |

**Conventions.** $g = \frac{1}{2\pi} \implies \phi(z)\phi(w)\sim-\log(z-w)$, $\bar\phi(\bar z)\bar\phi(\bar w)\sim-\log(\bar z-\bar w)$.









