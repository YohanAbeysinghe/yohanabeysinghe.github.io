#!/usr/bin/env ruby
# Verify that the built library reflects its source data and local cover files.
require 'yaml'
require 'json'
require 'cgi'
require 'pathname'

root = Pathname.new(__dir__).parent
site = Pathname.new(ENV.fetch('BOOKSHELF_SITE', root.join('_site').to_s))
data = YAML.load_file(ENV.fetch('BOOKSHELF_DATA', root.join('_data/bookshelf.yml').to_s))
html = site.join('bookshelf/index.html').read
books = data.fetch('books')
cards = html.scan(/<li class="library-card".*?<\/li>/m)
abort "Expected #{books.size} book cards, found #{cards.size}" unless cards.size == books.size
books.each do |book|
  escaped_title = CGI.escapeHTML(book.fetch('title'))
  matching = cards.select { |card| card.include?("<h3>#{escaped_title}</h3>") }
  abort "Expected one card for #{book['title']}" unless matching.size == 1
  card = matching.first
  abort "Author missing for #{book['title']}" unless card.include?(CGI.escapeHTML(book.fetch('authors')))
  subjects = JSON.parse(CGI.unescapeHTML(card.match(/data-subjects="([^"]*)"/)[1]))
  abort "Incorrect subjects for #{book['title']}" unless subjects == book.fetch('subjects')
  abort "Unknown subject for #{book['title']}" unless (subjects - data.fetch('subjects')).empty?
  if book['cover']
    cover = site.join(book['cover'].delete_prefix('/'))
    abort "Missing cover for #{book['title']}" unless cover.file? && cover.binread(3).bytes == [255, 216, 255]
    abort "Cover missing from card for #{book['title']}" unless card.include?(book['cover'])
  else
    abort "Missing fallback for #{book['title']}" unless card.include?('library-cover-fallback')
  end
end
studying = books.select { |book| book['status'] == 'currently_studying' }
section = html.match(/<section class="library-section" data-library-section(?:="")? aria-labelledby="currently-studying">(.*?)<\/section>/m)
abort 'Studying section does not match explicitly set status' unless !!section == !studying.empty?
if section
  studying.each do |book|
    abort "Studying book missing: #{book['title']}" unless section[1].include?("<h3>#{CGI.escapeHTML(book['title'])}</h3>")
  end
end
abort 'Unexpected PDF link on bookshelf' if html.split('<div class="library"', 2).last.match?(/(?:href|src)="[^"]*\.pdf(?:[?#][^"]*)?"/i)
puts "PASS: #{books.size} unique bookshelf cards, subjects, authors, #{books.count { |b| b['cover'] }} local covers, fallbacks, statuses, and no PDF links"
