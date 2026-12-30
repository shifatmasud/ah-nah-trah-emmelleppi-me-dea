// extracted from https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js at byte 879877
${...}
// directives
${...}

// system
var<private> instanceIndex : u32;

// locals
${...}

// structs
${...}

// uniforms
${...}

// vars
${...}

// codes
${...}

@compute @workgroup_size( ${...}, ${...}, ${...} )
fn main( ${...} ) {

	// local vars
	${...}

	// system
	instanceIndex = globalId.x
		+ globalId.y * ( ${...} * numWorkgroups.x )
		+ globalId.z * ( ${...} * numWorkgroups.x ) * ( ${...} * numWorkgroups.y );

	// flow
	${...}

}
