<?php
// This file is generated. Do not modify it manually.
return array(
	'unwrapped-group' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/unwrapped-group',
		'version' => '0.1.0',
		'title' => 'タグで囲う',
		'icon' => 'open-folder',
		'category' => 'design',
		'description' => '',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'anchor' => true,
			'customClassName' => true,
			'className' => false,
			'reusable' => true
		),
		'attributes' => array(
			'tagName' => array(
				'type' => 'string',
				'default' => 'div'
			)
		),
		'textdomain' => 'unwrapped-group',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
