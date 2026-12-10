/**
 * Stitch Admin UI - Interactive Features
 * Native Content Relationships Plugin v1.5.0
 */
(function ($) {
  'use strict';

  var NCStitch = {

    init: function () {
      this.bindEvents();
      this.initExplorer();
      this.initWpSidebarHover();
      this.initTopbarDropdown();
      this.moveAdminNotices();
    },

    bindEvents: function () {
      // Tab switching
      $(document).on('click', '.nc-tab', this.handleTabSwitch);

      // Settings nav
      $(document).on('click', '.nc-settings-nav-item', this.handleSettingsNav);

      // Modal open/close
      $(document).on('click', '.nc-open-modal', this.openModal);
      $(document).on('click', '.nc-modal-close, .nc-modal-overlay', this.closeModal);
      $(document).on('click', '.nc-modal', function (e) { e.stopPropagation(); });

      // Dropdown toggle
      $(document).on('click', '.nc-dropdown-toggle', this.toggleDropdown);

      // Table select all
      $(document).on('change', '.nc-select-all', this.handleSelectAll);
      $(document).on('change', '.nc-row-select', this.handleRowSelect);

      // Import tab switching
      $(document).on('click', '.nc-import-tab', this.handleImportTab);

      // Dropzone drag & drop
      this.initDropzone();

      // Toggle switches - fire change event for settings
      $(document).on('change', '.nc-toggle input', this.handleToggleChange);

      // Relationship Types: edit button
      $(document).on('click', '.nc-edit-type-btn', this.handleTypeEdit);

      // Relationship Types: modal submit
      $(document).on('click', '#nc-type-modal-submit', this.handleTypeSubmit);

      // Relationships: edit & delete
      $(document).on('click', '.nc-edit-relation-btn', this.handleRelationEdit);
      $(document).on('click', '.nc-delete-relation-btn', this.handleRelationDelete);

      // Relationships: Add Connection modal search & submit
      this.initRelationModal();

      // Relationships: Bulk actions
      $(document).on('click', '#nc-bulk-apply-btn', this.handleBulkApply);

      // Relationship Types: search & status filter
      $(document).on('input', '#nc-types-search', this.filterTypesTable);
      $(document).on('change', '#nc-types-status-filter', this.filterTypesTable);

      // Uninstall wipe confirmation
      $(document).on('change', '#nc_remove_data_on_uninstall', function () {
        if ($(this).is(':checked') && !window.confirm('Enabling this will erase all custom tables and relationships when the plugin is deleted. Continue?')) {
          $(this).prop('checked', false);
        }
      });

      // Escape key closes open modal
      $(document).on('keydown', function (e) {
        if (e.key === 'Escape') {
          var $open = $('.nc-modal-overlay.open').last();
          if ($open.length) {
            NCStitch.closeModalEl($open);
          }
        }
      });

      // Close dropdowns on outside click
      $(document).on('click', function (e) {
        if (!$(e.target).closest('.nc-dropdown, .nc-autocomplete-wrap').length) {
          $('.nc-dropdown-menu').hide();
          $('.nc-autocomplete-list').addClass('nc-hidden');
        }
      });
    },

    showToast: function (msg, isError) {
      $('.nc-toast').remove();
      var $t = $('<div class="nc-toast" role="status"></div>').text(msg);
      if (isError) $t.addClass('nc-toast-error');
      $('body').append($t);
      setTimeout(function () { $t.fadeOut(200, function () { $(this).remove(); }); }, 3200);
    },

    showModalError: function ($modal, msg) {
      var $err = $modal.find('.nc-form-error');
      if (msg) {
        $err.text(msg).removeClass('nc-hidden');
      } else {
        $err.text('').addClass('nc-hidden');
      }
    },

    // ===== Tab Switching =====
    handleTabSwitch: function (e) {
      e.preventDefault();
      var $tab = $(this);
      var target = $tab.data('tab');

      $tab.closest('.nc-tabs').find('.nc-tab').removeClass('active');
      $tab.addClass('active');

      // Show/hide tab content
      $('[data-tab-content]').addClass('nc-hidden');
      $('[data-tab-content="' + target + '"]').removeClass('nc-hidden');
    },

    // ===== Settings Navigation =====
    handleSettingsNav: function (e) {
      e.preventDefault();
      var $item = $(this);
      var target = $item.data('section');

      $item.closest('.nc-settings-nav-inner').find('.nc-settings-nav-item').removeClass('active');
      $item.addClass('active');

      if (target === 'all') {
        $('.nc-settings-section').removeClass('nc-hidden');
      } else {
        $('.nc-settings-section').addClass('nc-hidden');
        $('#nc-section-' + target).removeClass('nc-hidden');
      }
    },

    // ===== Modal =====
    openModal: function (e) {
      e.preventDefault();
      var modalId = $(this).data('modal');
      var $modal = $('#' + modalId);
      NCStitch._lastFocused = document.activeElement;
      NCStitch.showModalError($modal, '');
      $modal.addClass('open');
      $('body').css('overflow', 'hidden');
      setTimeout(function () {
        $modal.find('input:visible, select:visible, button:visible').first().trigger('focus');
      }, 20);
    },

    closeModalEl: function ($modal) {
      $modal.removeClass('open');
      $('body').css('overflow', '');
      if (NCStitch._lastFocused && typeof NCStitch._lastFocused.focus === 'function') {
        NCStitch._lastFocused.focus();
      }
    },

    closeModal: function (e) {
      e.preventDefault();
      NCStitch.closeModalEl($(this).closest('.nc-modal-overlay'));
    },

    // ===== Dropdown =====
    toggleDropdown: function (e) {
      e.preventDefault();
      e.stopPropagation();
      var $menu = $(this).siblings('.nc-dropdown-menu');
      $('.nc-dropdown-menu').not($menu).hide();
      $menu.toggle();
    },

    // ===== Table Selection =====
    handleSelectAll: function () {
      var checked = $(this).prop('checked');
      $('.nc-row-select').prop('checked', checked);
    },

    handleRowSelect: function () {
      var total = $('.nc-row-select').length;
      var selected = $('.nc-row-select:checked').length;
      $('.nc-select-all').prop('checked', total === selected && total > 0);
    },

    // ===== Import Tab =====
    handleImportTab: function (e) {
      e.preventDefault();
      var target = $(this).data('tab');

      $('.nc-import-tab').removeClass('active');
      $(this).addClass('active');

      $('.nc-import-section').addClass('nc-hidden');
      $('#nc-import-' + target).removeClass('nc-hidden');
    },

    // ===== Dropzone =====
    initDropzone: function () {
      var $dropzone = $('.nc-dropzone');
      if (!$dropzone.length) return;

      var $input = $dropzone.find('input[type="file"]');

      $dropzone.on('click', function () {
        $input.trigger('click');
      });

      $dropzone.on('dragover', function (e) {
        e.preventDefault();
        $(this).addClass('dragover');
      });

      $dropzone.on('dragleave', function () {
        $(this).removeClass('dragover');
      });

      $dropzone.on('drop', function (e) {
        e.preventDefault();
        $(this).removeClass('dragover');
        if (e.originalEvent.dataTransfer.files.length) {
          $input[0].files = e.originalEvent.dataTransfer.files;
          $input.trigger('change');
        }
      });
    },

    // ===== Toggle Change =====
    handleToggleChange: function () {
      // Auto-save indicator
      var $footer = $('.nc-sticky-footer');
      if ($footer.length) {
        $footer.find('.nc-sticky-footer-left').html(
          '<span class="material-symbols-outlined" style="font-size:16px;color:var(--nc-primary);">info</span> Unsaved changes'
        );
      }
    },

    // ===== Relationship Types: Filter =====
    filterTypesTable: function () {
      var q = $.trim($('#nc-types-search').val() || '').toLowerCase();
      var st = $('#nc-types-status-filter').val() || 'all';
      $('.nc-table tbody tr[data-slug]').each(function () {
        var $r = $(this);
        var txt = $r.text().toLowerCase();
        var rst = $r.data('status') || 'active';
        var show = (!q || txt.indexOf(q) !== -1) && (st === 'all' || rst === st);
        $r.toggle(show);
      });
    },

    // ===== Relationship Types: Edit =====
    handleTypeEdit: function (e) {
      e.preventDefault();
      e.stopPropagation();
      var $btn = $(this);
      var slug = $btn.data('slug');
      var label = $btn.data('label');
      var card = $btn.data('cardinality') || 'one-to-many';
      var bidirectional = $btn.data('bidirectional');
      var fromType = $btn.data('from') || 'post';
      var toType = $btn.data('to') || 'post';
      var isBuiltin = $btn.data('builtin');

      var $modal = $('#nc-type-modal');
      NCStitch.showModalError($modal, '');
      $('#nc_type_label').val(label);
      $('#nc_type_slug').val(slug).prop('readonly', !!isBuiltin);
      $modal.find('input[name="nc_cardinality"][value="' + card + '"]').prop('checked', true);
      $('#nc_toggle_bidir').prop('checked', !!bidirectional);
      $('#nc_type_from').val(fromType);
      $('#nc_type_to').val(toType);

      $modal.data('edit-mode', true).data('edit-slug', slug);
      $('#nc-type-modal-submit-text').text('Update Type');
      $('#nc-type-modal-title').text('Edit Relationship Type');

      NCStitch._lastFocused = document.activeElement;
      $modal.addClass('open');
      $('body').css('overflow', 'hidden');
    },

    // ===== Relationship Types: Submit (Create or Update) =====
    handleTypeSubmit: function (e) {
      e.preventDefault();
      var $modal = $('#nc-type-modal');
      var isEdit = $modal.data('edit-mode');
      var slug = isEdit ? $modal.data('edit-slug') : $.trim($('#nc_type_slug').val());
      var label = $.trim($('#nc_type_label').val());

      if (!label) {
        NCStitch.showModalError($modal, 'Label is required.');
        $('#nc_type_label').trigger('focus');
        return;
      }
      if (!slug) {
        slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
        $('#nc_type_slug').val(slug);
      }
      if (!slug) {
        NCStitch.showModalError($modal, 'Slug is required.');
        return;
      }

      NCStitch.showModalError($modal, '');
      var fromType = $('#nc_type_from').val() || 'post';
      var toType = $('#nc_type_to').val() || 'post';
      var cardinality = $modal.find('input[name="nc_cardinality"]:checked').val() || 'one-to-many';
      var bidirectional = $('#nc_toggle_bidir').is(':checked') ? 1 : 0;
      var sortable = $('#nc_toggle_sort').is(':checked') ? 1 : 0;
      var showRest = $('#nc_toggle_rest').is(':checked') ? 1 : 0;
      var enableMeta = $('#nc_toggle_meta').is(':checked') ? 1 : 0;

      var $submit = $('#nc-type-modal-submit');
      $submit.prop('disabled', true).css('opacity', '0.6');

      $.post(ncStitchData.ajaxUrl, {
        action: 'naticore_save_type',
        nonce: ncStitchData.nonce,
        slug: slug,
        label: label,
        cardinality: cardinality,
        bidirectional: bidirectional,
        sortable: sortable,
        show_in_rest: showRest,
        enable_meta: enableMeta,
        from_type: fromType,
        to_type: toType
      }, function (resp) {
        $submit.prop('disabled', false).css('opacity', '1');
        if (resp.success) {
          window.location.reload();
        } else {
          NCStitch.showModalError($modal, resp.data && resp.data.message ? resp.data.message : 'Error saving type.');
        }
      }).fail(function () {
        $submit.prop('disabled', false).css('opacity', '1');
        NCStitch.showModalError($modal, 'Network error while saving relationship type.');
      });
    },

    // ===== Relationships: Add Connection Modal =====
    initRelationModal: function () {
      var $modal = $('#nc-add-relation-modal');
      if (!$modal.length) return;

      var bindSearch = function ($input, $hiddenId, $list, getKind) {
        var timer = null;
        $input.on('input focus', function () {
          clearTimeout(timer);
          var q = $.trim($input.val());
          if (q.length < 1) { $list.addClass('nc-hidden').empty(); return; }
          timer = setTimeout(function () {
            $.post(ncStitchData.ajaxUrl, {
              action: 'naticore_stitch_search_objects',
              nonce: ncStitchData.nonce,
              kind: getKind(),
              search: q
            }, function (resp) {
              $list.empty();
              if (!resp.success || !resp.data || !resp.data.length) {
                $list.append('<div class="nc-text-xs nc-text-muted" style="padding:8px 12px;">No matches found</div>').removeClass('nc-hidden');
                return;
              }
              resp.data.forEach(function (item) {
                var $btn = $('<button type="button" class="nc-autocomplete-item"></button>');
                $btn.append($('<span></span>').text(item.title));
                $btn.append($('<span class="nc-text-xs nc-text-muted nc-font-mono"></span>').text('#' + item.id));
                $btn.on('click', function () {
                  $input.val(item.title + ' (#' + item.id + ')');
                  $hiddenId.val(item.id);
                  $list.addClass('nc-hidden').empty();
                });
                $list.append($btn);
              });
              $list.removeClass('nc-hidden');
            });
          }, 220);
        });
      };

      bindSearch($('#nc-rel-source-search'), $('#nc-rel-source-id'), $('#nc-rel-source-results'), function () {
        return $('#nc-rel-type-select option:selected').data('from') || 'post';
      });
      bindSearch($('#nc-rel-target-search'), $('#nc-rel-target-id'), $('#nc-rel-target-results'), function () {
        return $('#nc-rel-type-select option:selected').data('to') || 'post';
      });

      $('#nc-btn-create-relation').on('click', function (e) {
        e.preventDefault();
        var relType = $('#nc-rel-type-select').val();
        var toType = $('#nc-rel-type-select option:selected').data('to') || 'post';
        var fromId = $('#nc-rel-source-id').val();
        var toId = $('#nc-rel-target-id').val();
        if (!relType || !fromId || !toId) {
          NCStitch.showModalError($modal, 'Please select a relationship type, source object, and target object.');
          return;
        }
        NCStitch.showModalError($modal, '');
        var $btn = $(this).prop('disabled', true).css('opacity', '0.6');
        $.post(ncStitchData.ajaxUrl, {
          action: 'naticore_stitch_add_relation',
          nonce: ncStitchData.nonce,
          relation_type: relType,
          from_id: fromId,
          to_id: toId,
          to_type: toType
        }, function (resp) {
          $btn.prop('disabled', false).css('opacity', '1');
          if (resp.success) {
            window.location.reload();
          } else {
            NCStitch.showModalError($modal, resp.data && resp.data.message ? resp.data.message : 'Could not create connection.');
          }
        }).fail(function () {
          $btn.prop('disabled', false).css('opacity', '1');
          NCStitch.showModalError($modal, 'Network error while creating connection.');
        });
      });
    },

    // ===== Relationships: Bulk Actions =====
    handleBulkApply: function (e) {
      e.preventDefault();
      var op = $('#nc-bulk-action-select').val();
      var ids = $('.nc-row-select:checked').map(function () { return $(this).val(); }).get();
      if (!op || !ids.length) {
        NCStitch.showToast('Select a bulk action and at least one row.', true);
        return;
      }
      if (op === 'delete' && !window.confirm('Delete ' + ids.length + ' selected relationship(s)?')) {
        return;
      }
      $.post(ncStitchData.ajaxUrl, {
        action: 'naticore_stitch_bulk_relations',
        nonce: ncStitchData.nonce,
        bulk_action: op,
        ids: ids
      }, function (resp) {
        if (!resp.success) {
          NCStitch.showToast(resp.data && resp.data.message ? resp.data.message : 'Bulk action failed.', true);
          return;
        }
        if (op === 'export' && resp.data && resp.data.rows) {
          var blob = new Blob([JSON.stringify(resp.data.rows, null, 2)], { type: 'application/json' });
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'naticore-relations-export.json';
          a.click();
          NCStitch.showToast('Exported ' + resp.data.rows.length + ' relationship(s).', false);
        } else {
          window.location.reload();
        }
      }).fail(function () {
        NCStitch.showToast('Network error during bulk action.', true);
      });
    },

    // ===== Relationships: Edit =====
    handleRelationEdit: function (e) {
      e.preventDefault();
      var $btn = $(this);
      var relationId = $btn.data('relation-id');
      if (!relationId) return;

      $.get(ncStitchData.ajaxUrl, {
        action: 'naticore_get_relation',
        nonce: ncStitchData.nonce,
        relation_id: relationId
      }, function (resp) {
        if (resp.success && resp.data) {
          var base = ncStitchData.adminPostUrl || '/wp-admin/post.php';
          window.location.href = base + '?post=' + encodeURIComponent(resp.data.from_id) + '&action=edit';
        } else {
          NCStitch.showToast(resp.data && resp.data.message ? resp.data.message : 'Could not load relationship.', true);
        }
      });
    },

    // ===== Relationships: Delete =====
    handleRelationDelete: function (e) {
      e.preventDefault();
      var $btn = $(this);
      var relationId = $btn.data('relation-id');
      var fromId = $btn.data('from-id');
      var toId = $btn.data('to-id');
      var type = $btn.data('type');
      if (!relationId) return;

      var msg = 'Delete this relationship?';
      if (type) {
        msg = 'Delete the "' + type + '" relationship between #' + fromId + ' and #' + toId + '?';
      }
      if (!window.confirm(msg)) return;

      $btn.prop('disabled', true).css('opacity', '0.5');

      $.post(ncStitchData.ajaxUrl, {
        action: 'naticore_delete_relation',
        nonce: ncStitchData.nonce,
        relation_id: relationId
      }, function (resp) {
        if (resp.success) {
          var $row = $btn.closest('tr');
          $row.fadeOut(300, function () {
            $(this).remove();
            NCStitch.showToast('Relationship deleted.', false);
            var $count = $('.nc-pagination-bar .nc-text-xs');
            if ($count.length) {
              var text = $count.text();
              var match = text.match(/of ([\d,]+)/);
              if (match) {
                var newTotal = Math.max(0, parseInt(match[1].replace(/,/g, ''), 10) - 1);
                $count.text(text.replace(/of [\d,]+/, 'of ' + newTotal.toLocaleString()));
              }
            }
          });
        } else {
          $btn.prop('disabled', false).css('opacity', '1');
          NCStitch.showToast(resp.data && resp.data.message ? resp.data.message : 'Error deleting relationship.', true);
        }
      }).fail(function () {
        $btn.prop('disabled', false).css('opacity', '1');
        NCStitch.showToast('Network error while deleting relationship.', true);
      });
    },

    // ===== Explorer =====
    initExplorer: function () {
      var $canvas = $('#nc-canvas-surface');
      if (!$canvas.length) return;

      // Node selection
      $(document).on('click', '.nc-node-card', function () {
        $('.nc-node-card').removeClass('selected');
        $(this).addClass('selected');
        NCStitch.updateExplorerSidebar($(this).data('node-id'));
      });

      // Zoom controls
      $(document).on('click', '.nc-zoom-in', function () {
        NCStitch.zoomExplorer(10);
      });
      $(document).on('click', '.nc-zoom-out', function () {
        NCStitch.zoomExplorer(-10);
      });
      $(document).on('click', '.nc-zoom-fit', function () {
        NCStitch.resetZoom();
      });
    },

    currentZoom: 100,

    zoomExplorer: function (delta) {
      this.currentZoom = Math.max(50, Math.min(200, this.currentZoom + delta));
      $('#nc-canvas-surface').css('transform', 'scale(' + (this.currentZoom / 100) + ')');
      $('.nc-zoom-level').text(this.currentZoom + '%');
    },

    resetZoom: function () {
      this.currentZoom = 100;
      $('#nc-canvas-surface').css('transform', 'scale(1)');
      $('.nc-zoom-level').text('100%');
    },

    updateExplorerSidebar: function (nodeId) {
      // In production, this would fetch node data via AJAX
      // For now, it's a visual placeholder
      console.log('Explorer: selected node', nodeId);
    },

    // WP Admin Sidebar: show settings sub-items on hover of Settings
    initWpSidebarHover: function () {
      var $settingsItem = $('#adminmenu a[href*="page=naticore-settings"]').closest('li');
      var $subItems = $('#adminmenu li.nc-settings-sub');
      var isOnSettingsPage = $subItems.filter('.current').length > 0;

      if (isOnSettingsPage) {
        $subItems.addClass('nc-settings-sub-show');
        return;
      }

      var hoverTimeout;
      $settingsItem.on('mouseenter', function () {
        clearTimeout(hoverTimeout);
        $subItems.addClass('nc-settings-sub-show');
      });
      $settingsItem.on('mouseleave', function () {
        hoverTimeout = setTimeout(function () {
          $subItems.removeClass('nc-settings-sub-show');
        }, 200);
      });
      $subItems.on('mouseenter', function () {
        clearTimeout(hoverTimeout);
        $subItems.addClass('nc-settings-sub-show');
      });
      $subItems.on('mouseleave', function () {
        hoverTimeout = setTimeout(function () {
          $subItems.removeClass('nc-settings-sub-show');
        }, 200);
      });
    },

    // Move WP admin notices inside our custom layout so they aren't hidden under the fixed topbar
    moveAdminNotices: function () {
      var $notices = $('#wpbody-content > .notice, #wpbody-content > .update-nag, #wpbody-content > .updated, #wpbody-content > .error');
      var $main = $('.nc-main');
      if ($notices.length && $main.length) {
        var $noticeWrapper = $('<div class="nc-notices-wrapper" style="margin-bottom: 20px;"></div>');
        $notices.detach().appendTo($noticeWrapper);
        $main.prepend($noticeWrapper);
      }
    },

    // Stitch Topbar: Settings dropdown on hover
    initTopbarDropdown: function () {
      var $settingsTab = $('.nc-topbar-tab-settings-wrap');
      var $dropdown = $settingsTab.find('.nc-topbar-dropdown');
      var hideTimeout;

      $settingsTab.on('mouseenter', function () {
        clearTimeout(hideTimeout);
        $dropdown.addClass('nc-topbar-dropdown-show');
      });
      $settingsTab.on('mouseleave', function () {
        hideTimeout = setTimeout(function () {
          $dropdown.removeClass('nc-topbar-dropdown-show');
        }, 150);
      });
    }
  };

  $(document).ready(function () {
    NCStitch.init();
  });

})(jQuery);
