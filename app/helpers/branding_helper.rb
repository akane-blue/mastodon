# frozen_string_literal: true

module BrandingHelper
  def render_logo
    image_tag(frontend_asset_path('images/logo_icon.png'), alt: 'Mastodon', class: 'logo logo--icon')
  end

  def logo_as_symbol_icon
    inline_svg_tag 'logo-symbol-icon.svg', class: 'logo logo--icon', view_box: '0 0 79 79'
  end

  def logo_as_symbol_wordmark
    image_tag(frontend_asset_path('images/logo_wordmark.png'), alt: 'Mastodon', class: 'logo logo--wordmark', height: '24px')
  end
end
