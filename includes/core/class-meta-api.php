<?php
/**
 * Metadata API for content relationships
 */

// Exit if accessed directly
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Manage metadata stored against relationship IDs.
 *
 * @package NativeContentRelationships
 * @since 1.0.29
 */
class NATICORE_Meta_API {

	/**
	 * Shared instance.
	 *
	 * @var NATICORE_Meta_API|null
	 */
	private static $instance = null;

	/**
	 * Get the shared instance.
	 *
	 * @return NATICORE_Meta_API
	 */
	public static function get_instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Register the relationship metadata table with WordPress.
	 */
	private function __construct() {
		// Register the meta table to $wpdb so WP knows about it
		global $wpdb;
		$wpdb->content_relationmeta = $wpdb->prefix . 'content_relationmeta';
	}

	/**
	 * Add metadata to a relationship.
	 *
	 * @param int    $relation_id Relationship ID.
	 * @param string $meta_key    Metadata key.
	 * @param mixed  $meta_value  Metadata value.
	 * @param bool   $unique      Optional. Require the key to be unique for this relationship.
	 * @return int|false Metadata ID on success, false on failure.
	 */
	public static function add_meta( $relation_id, $meta_key, $meta_value, $unique = false ) {
		return add_metadata( 'content_relation', $relation_id, $meta_key, $meta_value, $unique );
	}

	/**
	 * Update metadata for a relationship.
	 *
	 * @param int    $relation_id Relationship ID.
	 * @param string $meta_key    Metadata key.
	 * @param mixed  $meta_value  Metadata value.
	 * @param mixed  $prev_value  Optional. Previous value to match.
	 * @return int|bool Metadata ID if added, true if updated, false on failure or no change.
	 */
	public static function update_meta( $relation_id, $meta_key, $meta_value, $prev_value = '' ) {
		return update_metadata( 'content_relation', $relation_id, $meta_key, $meta_value, $prev_value );
	}

	/**
	 * Delete metadata from a relationship.
	 *
	 * @param int    $relation_id Relationship ID.
	 * @param string $meta_key    Metadata key.
	 * @param mixed  $meta_value  Optional. Restrict deletion to this value.
	 * @return bool Whether any metadata was deleted.
	 */
	public static function delete_meta( $relation_id, $meta_key, $meta_value = '' ) {
		return delete_metadata( 'content_relation', $relation_id, $meta_key, $meta_value );
	}

	/**
	 * Read metadata for a relationship.
	 *
	 * @param int    $relation_id Relationship ID.
	 * @param string $meta_key    Optional. Omit to retrieve all keys.
	 * @param bool   $single      Optional. Return a single value for the specified key.
	 * @return mixed Metadata value or values, or false for an invalid ID.
	 */
	public static function get_meta( $relation_id, $meta_key = '', $single = false ) {
		return get_metadata( 'content_relation', $relation_id, $meta_key, $single );
	}

	/**
	 * Get all metadata for a relationship.
	 *
	 * @param int $relation_id Relation ID.
	 * @return array|false Values grouped by key, or false for an invalid ID.
	 */
	public static function get_all_meta( $relation_id ) {
		return get_metadata( 'content_relation', $relation_id );
	}
}

/**
 * Add metadata to a relationship.
 *
 * @param int    $relation_id Relationship ID.
 * @param string $meta_key    Metadata key.
 * @param mixed  $meta_value  Metadata value.
 * @param bool   $unique      Optional. Require the key to be unique for this relationship.
 * @return int|false Metadata ID on success, false on failure.
 */
function wp_add_relation_meta( $relation_id, $meta_key, $meta_value, $unique = false ) {
	return NATICORE_Meta_API::add_meta( $relation_id, $meta_key, $meta_value, $unique );
}

/**
 * Update metadata for a relationship.
 *
 * @param int    $relation_id Relationship ID.
 * @param string $meta_key    Metadata key.
 * @param mixed  $meta_value  Metadata value.
 * @param mixed  $prev_value  Optional. Previous value to match.
 * @return int|bool Metadata ID if added, true if updated, false on failure or no change.
 */
function wp_update_relation_meta( $relation_id, $meta_key, $meta_value, $prev_value = '' ) {
	return NATICORE_Meta_API::update_meta( $relation_id, $meta_key, $meta_value, $prev_value );
}

/**
 * Delete metadata from a relationship.
 *
 * @param int    $relation_id Relationship ID.
 * @param string $meta_key    Metadata key.
 * @param mixed  $meta_value  Optional. Restrict deletion to this value.
 * @return bool Whether any metadata was deleted.
 */
function wp_delete_relation_meta( $relation_id, $meta_key, $meta_value = '' ) {
	return NATICORE_Meta_API::delete_meta( $relation_id, $meta_key, $meta_value );
}

/**
 * Read metadata for a relationship.
 *
 * @param int    $relation_id Relationship ID.
 * @param string $meta_key    Optional. Omit to retrieve all keys.
 * @param bool   $single      Optional. Return a single value for the specified key.
 * @return mixed Metadata value or values, or false for an invalid ID.
 */
function wp_get_relation_meta( $relation_id, $meta_key = '', $single = false ) {
	return NATICORE_Meta_API::get_meta( $relation_id, $meta_key, $single );
}
