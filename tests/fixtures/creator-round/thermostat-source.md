# A toy heater model

At each numbered tick, the sensor supplies one temperature reading. A present
sensor reads the actual room temperature at that tick. A delayed sensor instead
reports the actual room temperature from one tick earlier. The controller uses
the reading to choose the heater command for the interval between the current
tick and the next tick. In this toy model, an on command makes the actual room
temperature rise by two degrees by the next tick. An off command makes it fall
by one degree. The controller has no other input revealing the actual temperature.

With a single target, the error equals target minus reading. Turn the heater on
when the error is positive. Turn it off on a zero or negative error.

An alternative is a controller with a lower and upper threshold. Turn the heater
on when the reading is at or below the lower threshold. Turn it off when the
reading is at or above the upper threshold. Strictly between the two thresholds,
keep the previous heater command. That dependence on the previous command is
called hysteresis. This changes the switching rule, while the sensor and room
update rules stay the same. It cannot make a delayed sensor report sooner.
The toy model does not establish a general stability guarantee.
