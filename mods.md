---
title: Разрешённые моды
layout: default
description: "Разрешённые моды для Мира танков Lesta Games: прицелы, интерфейс, мини-карта, озвучка и другие полезные модификации. Описание, установка и обновления."
---

<div class="container-xl category-page">
	
    <div class="row">
        <div class="col-xl-9 col-lg-9 topmargin"><!-- list -->
			<div>
				<h1>Моды для Мира танков</h1>

				<p>В этом разделе собраны разрешённые модификации для «Мира танков» Lesta Games. Здесь вы найдёте полезные моды, которые помогают настроить игровой интерфейс, изменить прицел, улучшить отображение мини-карты, установить новую озвучку экипажа и сделать игровой процесс удобнее.</p>

				<p>Для каждой модификации мы подготовим описание возможностей, инструкции по скачиванию и установке, а также информацию о совместимости с актуальной версией игры. Особое внимание уделяем безопасности: публикуем моды, соответствующие правилам Lesta Games, и не размещаем запрещённые дополнения, дающие нечестное преимущество в бою.</p>

				<p>Выбирайте подходящие модификации, настраивайте клиент под себя и играйте с комфортом!</p>
			</div>	
		
			{% for post in site.categories.mods limit:12 %} 
				<div class="row list-item">
					<div class="col-xl-4 col-lg-4 col-md-4 col-sm-4">
						<div class="list-item-img">
							<a href="{{ post.url }}">
								<img src='{{ post.image }}'>
							</a>
						</div>
					</div>
					<div class="col-xl-8 col-lg-8 col-md-8 col-sm-8">
						<a href="{{ post.url }}">
							<h3>{% if post.header %}{{ post.header | escape }}{% else %}{{ post.title | escape }}{% endif %}</h3>
						</a>
						<p>
							<time datetime='{{ post.date|date:"%d.%m.%Y" }}' class="item-published"><i class="fa fa-calendar" aria-hidden="true"></i> {{ post.date|date:"%d.%m.%Y" }}</time>
						</p>
						<p>{{ post.content | strip_html | truncatewords: 35 }}</p>
					</div>
				</div>
			{% endfor %}
		</div><!-- topmargin -->
	    
		<div class="col-xl-3 col-lg-3 topmargin sidebar"><!-- sidebar -->
			{%- include sidebar.html -%}
		</div><!-- topmargin -->
    </div><!-- row -->
	
	<div class="row">
        <div class="col-9 topmargin" style="text-align: right;">
			<a href="/list" >Больше материалов...</a>
		</div>
	</div><!-- row -->

</div><!-- container -->
