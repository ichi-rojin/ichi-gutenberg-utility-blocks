import './style.scss';
import './editor.scss';

import times from 'lodash.times';
import metadata from './block.json';

const { registerBlockType } = wp.blocks;
const { InnerBlocks } = wp.editor;

const el = wp.element.createElement;

import {
  PanelBody,
  BaseControl,
  Button,
} from '@wordpress/components';

import {
  InspectorControls,
  __experimentalBlock as Block,
} from '@wordpress/block-editor';

import { createBlock } from '@wordpress/blocks';

registerBlockType( metadata.name, {
  edit: function( {attributes, setAttributes, className} ) {
	const {
	  tagName,
	} = attributes;

	const BlockWrapper = () => {
	  return el(
		tagName,
		{
		  className: className
		},
		[el(
		  InnerBlocks,
		  {
			templateLock: false
		  }
		)]
	  );
	}

	const tagNames = [
	  'div',
	  'section',
	  'ul',
	  'ol',
	  'li'
	];

	return (
	  <React.Fragment>
		<InspectorControls>
		  <PanelBody
			title={ 'ブロック設定' }
		  >
			<BaseControl
			  label={ 'タグ' }
			>
			  <div className="smb-list-icon-selector">
				{ times( tagNames.length, ( index ) => {
				  const onClickTagName = () => {
					setAttributes( {
					  tagName: tagNames[ index ],
					} );
				  };

				  const isPrimary =
					tagName === tagNames[ index ];
				  return (
					<Button
					  isDefault={ ! isPrimary }
					  isPrimary={ isPrimary }
					  onClick={ onClickTagName }
					>
					  { tagNames[ index ] }
					</Button>
				  );
				} ) }
			  </div>
			</BaseControl>

		  </PanelBody>

		</InspectorControls>
		<BlockWrapper/>
	  </React.Fragment>
	);
  },
  save: function( {attributes, className} ) {
	const {
	  tagName,
	} = attributes;
	return el(
	  tagName,
	  {
		className: className
	  },
	  [el( InnerBlocks.Content )]
	);
  },
  transforms: {
	from: [
	  {
		type: 'block',
		isMultiBlock: true,
		blocks: [ 'core/group' ],
		__experimentalConvert( blocks ) {
		  // グループブロックから変換
		  const group = blocks[0];

		  const groupInnerBlocks = group.innerBlocks.map( ( block ) => {
			return createBlock(
			  block.name,
			  block.attributes,
			  block.innerBlocks
			);
		  } );

		  return createBlock(
			metadata.name,
			group.attributes,
			groupInnerBlocks
		  );
		},
	  },
	],
  },
} );
