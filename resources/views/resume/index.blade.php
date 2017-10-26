@extends('layout.master')
@section('page-title', trans('labels.resume'))


@section('content')
	<section role="main">
		<article class="resume">
		    <section class="summary">
	            @include('resume._summary')
	        </section>

			<section class="experience">
				@include('resume._experience')
			</section>

			<section class="education">
				@include('resume._education')
			</section>

			<section class="skills">
				@include('resume._skills')
			</section>
		</article>
	</section>
@endsection
