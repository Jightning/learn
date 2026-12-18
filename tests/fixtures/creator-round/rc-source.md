# An ideal RC switching model

A switched ideal capacitor is connected through a finite positive resistance
to a constant voltage source. The voltage on the same capacitor immediately
after a switch equals its just-before voltage. Changing capacitor voltage
takes charge, and the finite resistor limits the current. After a long time
the current tends to zero, so the resistor voltage drop tends to zero and the
capacitor voltage tends to the new source voltage.

Let t be time since switching, V_initial the capacitor voltage just after
switching, and V_final the voltage it approaches. Let R be the total resistance
in the post-switch series path and C the capacitance. Then the time constant
tau = R times C is in seconds when R is in ohms and C is in farads. The response
is V(t) = V_final + (V_initial − V_final) exp(−t/tau). The difference from
the final voltage has its original sign and shrinks. At t = tau, about 36.8%
of the initial difference from the final voltage remains.

If initial and final voltages differ, an intermediate target is reached once
at positive finite time. An initial-voltage target holds at t = 0. The final
voltage is approached and never reached exactly at finite time in this ideal
model. Voltages beyond those endpoints are not reached. For an intermediate
target, divide its signed difference from the final voltage by the initial
signed difference from the final voltage. This ratio lies between zero and
one. The time is −tau times the natural logarithm of the ratio.
If initial and final voltages match, the voltage stays constant.
