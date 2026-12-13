//The process module exposes properties and methods for you 
// to get certain information about the current execution context.
// Gets all environment variables available to the current Node.js process
console.log(process.env);

// Gets the current Node.js environment mode (like 'development' or 'production')
console.log(process.env.NODE_ENV); // development

// Gets the path of the shell program running the Node.js process
console.log(process.env.SHELL); // /bin/bash

// Gets the system PATH variable where executables are searched for
console.log(process.env.PATH); // /usr/local/bin:/usr/bin:/bin

// Gets the present working directory from where the process was started
console.log(process.env.PWD); // /home/magdy/Documents/projects/.......

// Gets the username of the user running the current process
console.log(process.env.USER); // magdy


//process.argv lets you read command-line arguments:
console.log(process.argv);
//The cwd() method shows the current working directory:
console.log(process.cwd()); // /home/magdy/Documents/projects/JavaScript_Development/BackEnd_Express/node_core_modules

//You can then use the emitWarning() method to trigger a custom warning:
process.emitWarning('This is a custom warning message', 'CustomWarning');