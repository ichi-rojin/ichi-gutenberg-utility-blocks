import './style.scss';
import './editor.scss';

import times from 'lodash.times';
import metadata from './block.json';

import { registerBlockType, createBlock } from '@wordpress/blocks';

import {
	InnerBlocks,
	InspectorControls,
	useBlockProps,
} from '@wordpress/block-editor';

import {
	PanelBody,
	BaseControl,
	Button,
} from '@wordpress/components';

import { Fragment } from '@wordpress/element';

registerBlockType(metadata.name, {
	edit: ({ attributes, setAttributes }) => {
		const { tagName } = attributes;

		const tagNames = [
			'div',
			'section',
			'nav',
			'ul',
			'ol',
			'li',
			'header',
			'footer',
		];

		// Gutenberg に wrapper を完全委譲
		const blockProps = useBlockProps();

		return (
			<Fragment>
				<InspectorControls>
					<PanelBody title="ブロック設定">
						<BaseControl label="タグ">
							<div className="smb-list-icon-selector">
								{times(tagNames.length, (index) => {
									const currentTag = tagNames[index];
									const isPrimary = tagName === currentTag;

									return (
										<Button
											key={currentTag}
											isPrimary={isPrimary}
											isSecondary={!isPrimary}
											onClick={() =>
												setAttributes({
													tagName: currentTag,
												})
											}
										>
											{currentTag}
										</Button>
									);
								})}
							</div>
						</BaseControl>
					</PanelBody>
				</InspectorControls>

				{/*
					tagName だけ差し替えて
					className / style / data-* は全部 Gutenberg 任せ
				*/}
				{React.createElement(
					tagName,
					blockProps,
					<InnerBlocks templateLock={false} />
				)}
			</Fragment>
		);
	},

	save: ({ attributes }) => {
		const { tagName } = attributes;

		const blockProps = useBlockProps.save();

		return React.createElement(
			tagName,
			blockProps,
			<InnerBlocks.Content />
		);
	},

	transforms: {
		from: [
			{
				type: 'block',
				isMultiBlock: true,
				blocks: ['core/group'],

				__experimentalConvert(blocks) {
					const group = blocks[0];

					const innerBlocks = group.innerBlocks.map((block) =>
						createBlock(
							block.name,
							block.attributes,
							block.innerBlocks
						)
					);

					// className は attributes に含まれないので
					// ここでは気にしなくていい（useBlockProps が処理）
					return createBlock(
						metadata.name,
						{
							...group.attributes,
						},
						innerBlocks
					);
				},
			},
		],
	},
});
